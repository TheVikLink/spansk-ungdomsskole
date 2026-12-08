import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

const DEFAULT_OUT_DIR = 'output/exam-audio-batches';
const DEFAULT_EXAM_DATA_PATH = 'eksamen/exam-data.js';

export function loadExamWorkshopData(examDataPath = DEFAULT_EXAM_DATA_PATH) {
  const code = readFileSync(examDataPath, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.EXAM_WORKSHOP_DATA;
}

/**
 * Normalizes multi-sentence examiner prompts (e.g. "...? ¿Por qué?") so
 * ffmpeg silencedetect treats each prompt as a single continuous speech segment.
 */
export function prepareExaminerPromptForBatch(spanishText) {
  const cleaned = String(spanishText || '')
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned.replace(/\?\s*¿Por qué\?/giu, ', ¿y por qué?');
}

export function collectExamAudioItems(data) {
  const tenTasks = data?.tracks?.['10-trinn']?.tasks || [];
  const tenTrinnItems = [];

  for (const task of tenTasks) {
    (task.examinerQuestions || []).forEach((q, idx) => {
      const targetPath = q.expectedAudioPath || `audio/eksamen/10-trinn/${task.id}-q${idx + 1}.mp3`;
      tenTrinnItems.push({
        id: `${task.id}-q${idx + 1}`,
        track: '10-trinn',
        taskId: task.id,
        questionIndex: idx,
        locale: 'es-ES',
        mode: 'split',
        rawText: q.es,
        ttsText: prepareExaminerPromptForBatch(q.es),
        targetPath,
        audioSrc: `../${targetPath}`,
      });
    });
  }

  const vgsItems = [];
  for (const trackId of ['vgs-1', 'vgs-2', 'vgs-3']) {
    for (const set of data?.tracks?.[trackId]?.sets || []) {
      const lt = set.listeningTask;
      if (!lt) continue;
      const targetPath = lt.expectedAudioPath || `audio/eksamen/vgs/${lt.id}.mp3`;
      const localeMatch = String(lt.variantLabel || '').match(/\b(es-[A-Z]{2})\b/);
      const locale = localeMatch ? localeMatch[1] : 'es-ES';
      vgsItems.push({
        id: lt.id,
        track: trackId,
        setId: set.id,
        title: lt.title,
        variantLabel: lt.variantLabel,
        locale,
        mode: 'whole',
        ttsText: String(lt.transcriptEs || '').normalize('NFC').replace(/\s+/g, ' ').trim(),
        targetPath,
        audioSrc: `../${targetPath}`,
      });
    }
  }

  return { tenTrinnItems, vgsItems };
}

export function exportExamAudioBatches({
  outDir = DEFAULT_OUT_DIR,
  examDataPath = DEFAULT_EXAM_DATA_PATH,
} = {}) {
  const data = loadExamWorkshopData(examDataPath);
  const { tenTrinnItems, vgsItems } = collectExamAudioItems(data);

  mkdirSync(outDir, { recursive: true });
  mkdirSync(join(outDir, 'batch-2-vgs-es-es'), { recursive: true });
  mkdirSync(join(outDir, 'batch-3-vgs-latam'), { recursive: true });

  const batch1Text = `${tenTrinnItems.map((item) => item.ttsText).join('\n\n')}\n`;
  const batch1Path = join(outDir, 'batch-1-10trinn-es-es.txt');
  writeFileSync(batch1Path, batch1Text, 'utf8');

  const vgsFiles = [];
  for (const item of vgsItems) {
    const folder = item.locale === 'es-ES' ? 'batch-2-vgs-es-es' : 'batch-3-vgs-latam';
    const filePath = join(outDir, folder, `${item.id}.txt`);
    writeFileSync(filePath, `${item.ttsText}\n`, 'utf8');
    vgsFiles.push({ ...item, batchFile: filePath });
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    batches: [
      {
        batchId: 'batch-1-10trinn-es-es',
        locale: 'es-ES',
        mode: 'split',
        textFile: batch1Path,
        items: tenTrinnItems,
      },
      ...vgsFiles.map((item) => ({
        batchId: item.id,
        locale: item.locale,
        mode: 'whole',
        textFile: item.batchFile,
        items: [item],
      })),
    ],
  };

  const manifestPath = join(outDir, 'manifest.json');
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  return {
    outDir,
    manifestPath,
    batch1Path,
    tenTrinnCount: tenTrinnItems.length,
    vgsCount: vgsItems.length,
    vgsFiles,
    manifest,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const res = exportExamAudioBatches();
  console.log(`Eksporterte ${res.tenTrinnCount} 10.-trinn-spørsmål -> ${res.batch1Path}`);
  console.log(`Eksporterte ${res.vgsCount} VGS-lyttemanus -> ${res.outDir}/batch-2-vgs-es-es/ og ${res.outDir}/batch-3-vgs-latam/`);
  console.log(`Manifest: ${res.manifestPath}`);
}
