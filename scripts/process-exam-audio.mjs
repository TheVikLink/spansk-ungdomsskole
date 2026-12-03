import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  computeSpeechSegments,
  detectSilences,
  probeDurationSec,
} from './split-word-audio-batch.mjs';

const DEFAULT_MANIFEST_PATH = 'output/exam-audio-batches/manifest.json';
const DEFAULT_EXAM_DATA_PATH = 'eksamen/exam-data.js';
const DEFAULT_EXAM_AUDIO_MANIFEST_PATH = 'eksamen/exam-audio-manifest.json';

export function syncExamDataAudioSources({
  examDataPath = DEFAULT_EXAM_DATA_PATH,
  audioManifestPath = DEFAULT_EXAM_AUDIO_MANIFEST_PATH,
  baseDir = '.',
} = {}) {
  let source = readFileSync(examDataPath, 'utf8');
  const activeEntries = [];

  source = source.replace(
    /audioSrc:\s*(?:null|'[^']*'),\s*\n(\s*)expectedAudioPath:\s*'([^']+)'/g,
    (match, indent, expectedPath) => {
      const diskPath = baseDir === '.' ? expectedPath : `${baseDir.replace(/\/$/, '')}/${expectedPath}`;
      const exists = existsSync(diskPath);
      if (exists) {
        activeEntries.push({
          path: expectedPath,
          audioSrc: `../${expectedPath}`,
        });
      }
      const nextAudioSrc = exists ? `'../${expectedPath}'` : 'null';
      return `audioSrc: ${nextAudioSrc},\n${indent}expectedAudioPath: '${expectedPath}'`;
    },
  );

  writeFileSync(examDataPath, source, 'utf8');
  writeFileSync(
    audioManifestPath,
    `${JSON.stringify({ updatedAt: new Date().toISOString(), entries: activeEntries }, null, 2)}\n`,
    'utf8',
  );
  return { examDataPath, audioManifestPath, activeCount: activeEntries.length, entries: activeEntries };
}

export function processExamAudio({
  inputPath,
  batchId,
  mode,
  manifestPath = DEFAULT_MANIFEST_PATH,
  examDataPath = DEFAULT_EXAM_DATA_PATH,
  audioManifestPath = DEFAULT_EXAM_AUDIO_MANIFEST_PATH,
  baseDir = '.',
  silenceDb = '-35dB',
  minSilenceSec = 0.7,
  padSec = 0.08,
  minSpeechSec = 0.25,
  skipLoudnorm = false,
  dryRun = false,
} = {}) {
  if (!inputPath || !existsSync(inputPath)) {
    throw new Error(`Finner ikke innfil: ${inputPath}`);
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const batch = (manifest.batches || []).find((b) => b.batchId === batchId);
  if (!batch) {
    throw new Error(
      `Ukjent batchId «${batchId}». Tilgjengelige: ${(manifest.batches || []).map((b) => b.batchId).join(', ')}`,
    );
  }
  const resolvedMode = mode || batch.mode || 'split';

  if (resolvedMode === 'whole') {
    if (batch.items.length !== 1) {
      throw new Error(`--mode whole krever én målfil per batch (fant ${batch.items.length})`);
    }
    const item = batch.items[0];
    const outFile = baseDir === '.' ? item.targetPath : `${baseDir.replace(/\/$/, '')}/${item.targetPath}`;
    const durationSec = probeDurationSec(inputPath);

    if (dryRun) {
      return {
        batchId,
        mode: 'whole',
        dryRun: true,
        durationSec,
        outputs: [{ targetPath: item.targetPath, durationSec }],
      };
    }

    mkdirSync(dirname(outFile), { recursive: true });
    const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', inputPath];
    if (!skipLoudnorm) {
      args.push('-af', 'loudnorm=I=-16:TP=-1.5:LRA=11');
    }
    args.push('-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-q:a', '4', outFile);
    execFileSync('ffmpeg', args, { stdio: 'inherit' });

    const synced = syncExamDataAudioSources({ examDataPath, audioManifestPath, baseDir });
    return { batchId, mode: 'whole', dryRun: false, written: [item.targetPath], synced };
  }

  const durationSec = probeDurationSec(inputPath);
  const silences = detectSilences(inputPath, { silenceDb, minSilenceSec });
  const segments = computeSpeechSegments(silences, durationSec, { padSec, minSpeechSec });

  if (segments.length !== batch.items.length) {
    const preview = segments
      .slice(0, 10)
      .map((s, i) => `#${i + 1} ${s.start}-${s.end}s`)
      .join(', ');
    throw new Error(
      `Antall oppdagede klipp (${segments.length}) matcher ikke «${batchId}» (${batch.items.length} spørsmål). `
        + `Juster --min-silence (nå ${minSilenceSec}s) eller --silence-db (nå ${silenceDb}). Første segmenter: ${preview}`,
    );
  }

  const lengthWarnings = [];
  const outputs = batch.items.map((item, idx) => {
    const seg = segments[idx];
    const segDur = Number((seg.end - seg.start).toFixed(2));
    const wordCount = String(item.ttsText || '').trim().split(/\s+/).length;
    const secPerWord = segDur / Math.max(1, wordCount);
    if (secPerWord < 0.16 || secPerWord > 1.4) {
      lengthWarnings.push({ index: idx + 1, id: item.id, segDur, wordCount });
    }
    return { id: item.id, ttsText: item.ttsText, targetPath: item.targetPath, segment: seg, segDur };
  });

  if (dryRun) {
    return {
      batchId,
      mode: 'split',
      dryRun: true,
      count: batch.items.length,
      lengthWarnings,
      outputs,
    };
  }

  const written = [];
  for (let i = 0; i < batch.items.length; i += 1) {
    const item = batch.items[i];
    const seg = segments[i];
    const outFile = baseDir === '.' ? item.targetPath : `${baseDir.replace(/\/$/, '')}/${item.targetPath}`;
    mkdirSync(dirname(outFile), { recursive: true });
    const args = [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      inputPath,
      '-ss',
      String(seg.start),
      '-to',
      String(seg.end),
    ];
    if (!skipLoudnorm) {
      args.push('-af', 'loudnorm=I=-16:TP=-1.5:LRA=11');
    }
    args.push('-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-q:a', '4', outFile);
    execFileSync('ffmpeg', args, { stdio: 'inherit' });
    const writtenDur = probeDurationSec(outFile);
    if (writtenDur < 0.2) {
      throw new Error(`Tom eller avkortet lydfil generert: ${outFile} (${writtenDur}s)`);
    }
    written.push(item.targetPath);
  }

  const synced = syncExamDataAudioSources({ examDataPath, audioManifestPath, baseDir });
  return { batchId, mode: 'split', dryRun: false, count: written.length, written, lengthWarnings, synced };
}

function parseArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--skip-loudnorm') opts.skipLoudnorm = true;
    else if (arg === '--input' && argv[i + 1]) opts.inputPath = argv[++i];
    else if (arg === '--batch' && argv[i + 1]) opts.batchId = argv[++i];
    else if (arg === '--mode' && argv[i + 1]) opts.mode = argv[++i];
    else if (arg === '--min-silence' && argv[i + 1]) opts.minSilenceSec = Number(argv[++i]);
    else if (arg === '--silence-db' && argv[i + 1]) opts.silenceDb = argv[++i];
  }
  return opts;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opts = parseArgs(process.argv.slice(2));
  const result = processExamAudio(opts);
  console.log(JSON.stringify(result, null, 2));
}
