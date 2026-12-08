import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { probeDurationSec, splitBatchAudio } from './split-word-audio-batch.mjs';

const API_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const DEFAULT_MODEL = 'gemini-3.8-flash-tts';
const DEFAULT_VOICE_NAME = 'Spansk123-ES';
const DEFAULT_VOICE_DESCRIPTION =
  'Warm, clear, articulate native European Castilian Spanish (es-ES, central Spain standard pronunciation) '
  + 'language teacher in her early 30s. Medium-warm timbre, calm and steady educational pacing, crisp enunciation, '
  + 'clean studio recording with zero background noise, friendly and natural delivery for Spanish vocabulary flashcards.';
const DEFAULT_STYLE =
  'Read each Spanish vocabulary word or short phrase clearly and naturally in standard European Spanish (es-ES), '
  + 'like a calm language teacher recording flashcards. Pronounce each item cleanly with a distinct, silent '
  + '1.2-second pause after every period so each word is clearly separated. Do not add extra words, numbers, or commentary.';

export function loadGeminiApiKey({ cwd = process.cwd() } = {}) {
  const envKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (envKey && !/^DIN_NØKKEL/i.test(envKey)) {
    return envKey;
  }
  for (const filename of ['.env.local', '.env']) {
    const filePath = join(cwd, filename);
    if (!existsSync(filePath)) continue;
    let found = '';
    for (const line of readFileSync(filePath, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?GEMINI_API_KEY\s*=\s*(.+?)\s*$/);
      if (!match) continue;
      const candidate = match[1].replace(/^["']|["']$/g, '').trim();
      if (candidate && !/^DIN_NØKKEL/i.test(candidate)) {
        found = candidate;
      }
    }
    if (found) return found;
  }
  throw new Error('Fant ingen gyldig GEMINI_API_KEY i miljøvariabler, .env.local eller .env.');
}

async function geminiJson(path, { apiKey, method = 'GET', body = null } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'x-goog-api-key': apiKey,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Ugyldig JSON fra Gemini API (${res.status}): ${text.slice(0, 300)}`);
  }
  if (!res.ok) {
    const msg = data?.error?.message || text.slice(0, 300);
    throw new Error(`Gemini API-feil (${res.status} på ${method} ${path}): ${msg}`);
  }
  return data;
}

export async function ensureDesignedVoice({
  apiKey,
  voiceId = '',
  voiceName = DEFAULT_VOICE_NAME,
  model = DEFAULT_MODEL,
  description = DEFAULT_VOICE_DESCRIPTION,
} = {}) {
  if (voiceId) {
    return { id: voiceId, display_name: voiceName || voiceId, created: false };
  }
  const listed = await geminiJson('/voices?type=prompted&page_size=100', { apiKey });
  const existing = (listed.voices || []).find(
    v => String(v.display_name || '').trim().toLowerCase() === voiceName.trim().toLowerCase(),
  );
  if (existing?.id) {
    return { id: existing.id, display_name: existing.display_name, created: false };
  }

  const created = await geminiJson('/voices', {
    apiKey,
    method: 'POST',
    body: {
      store: true,
      voice: {
        model,
        type: 'prompted',
        display_name: voiceName,
        gender: 'female',
        language_code: 'es-ES',
        prompted: {
          input: description,
        },
      },
    },
  });
  if (!created?.id) {
    throw new Error('Opprettelse av stemme returnerte ingen voice-ID.');
  }
  return { id: created.id, display_name: created.display_name || voiceName, created: true };
}

function extractAudioFromInteraction(data) {
  if (data?.output_audio?.data) {
    return data.output_audio;
  }
  const steps = Array.isArray(data?.steps) ? data.steps : [];
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    const step = steps[i];
    if (step?.type !== 'model_output' || !Array.isArray(step.content)) continue;
    for (let j = step.content.length - 1; j >= 0; j -= 1) {
      const part = step.content[j];
      if (part?.type === 'audio' && part?.data) {
        return part;
      }
    }
  }
  return null;
}

export async function synthesizeBatchWav({
  apiKey,
  text,
  voiceId,
  outputPath,
  model = DEFAULT_MODEL,
  style = DEFAULT_STYLE,
} = {}) {
  const data = await geminiJson('/interactions', {
    apiKey,
    method: 'POST',
    body: {
      model,
      store: false,
      input: [
        {
          type: 'user_input',
          content: [
            {
              type: 'text',
              text,
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          { voice: voiceId },
        ],
      },
    },
  });

  const audio = extractAudioFromInteraction(data);
  if (!audio?.data) {
    throw new Error(`Gemini TTS returnerte ingen lyddata (status=${data?.status || 'ukjent'}).`);
  }
  const wavBuffer = Buffer.from(audio.data, 'base64');
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, wavBuffer);
  return {
    outputPath,
    bytes: wavBuffer.length,
    mimeType: audio.mime_type || 'audio/wav',
    usage: data?.usage || null,
  };
}

function resolveBatchText(batch, manifestPath) {
  if (batch.txtFile) {
    const candidate = resolve(dirname(manifestPath), batch.txtFile);
    if (existsSync(candidate)) {
      return readFileSync(candidate, 'utf8').trim();
    }
  }
  const defaultTxt = join(dirname(manifestPath), `${batch.batchId}.txt`);
  if (existsSync(defaultTxt)) {
    return readFileSync(defaultTxt, 'utf8').trim();
  }
  return (batch.items || [])
    .map(item => {
      const raw = String(item.ttsText || item.spansk || '').trim();
      return /[.!?]$/.test(raw) ? raw : `${raw}.`;
    })
    .join('\n\n');
}

function parseCliArgs(argv) {
  const args = {
    manifestPath: 'output/word-audio-batches/manifest.json',
    batchIds: [],
    allBatches: false,
    voiceId: '',
    voiceName: DEFAULT_VOICE_NAME,
    outDir: '',
    model: DEFAULT_MODEL,
    style: DEFAULT_STYLE,
    split: false,
    dryRunSplit: false,
    sourceName: 'google-ai-studio-es-es',
    silenceDb: '-35dB',
    minSilenceSec: 0.35,
    listVoices: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--manifest' && argv[i + 1]) args.manifestPath = argv[++i];
    else if (arg === '--batch' && argv[i + 1]) args.batchIds.push(argv[++i]);
    else if (arg === '--all-batches') args.allBatches = true;
    else if (arg === '--voice' && argv[i + 1]) args.voiceId = argv[++i];
    else if (arg === '--voice-name' && argv[i + 1]) args.voiceName = argv[++i];
    else if (arg === '--out-dir' && argv[i + 1]) args.outDir = argv[++i];
    else if (arg === '--model' && argv[i + 1]) args.model = argv[++i];
    else if (arg === '--style' && argv[i + 1]) args.style = argv[++i];
    else if (arg === '--split') args.split = true;
    else if (arg === '--dry-run-split') args.dryRunSplit = true;
    else if (arg === '--source' && argv[i + 1]) args.sourceName = argv[++i];
    else if (arg === '--silence-db' && argv[i + 1]) args.silenceDb = argv[++i];
    else if (arg === '--min-silence' && argv[i + 1]) args.minSilenceSec = Number(argv[++i]);
    else if (arg === '--list-voices') args.listVoices = true;
  }
  return args;
}

async function main() {
  const args = parseCliArgs(process.argv.slice(2));
  const apiKey = loadGeminiApiKey();

  if (args.listVoices) {
    const data = await geminiJson('/voices?type=prompted&page_size=100', { apiKey });
    console.log(JSON.stringify((data.voices || []).map(v => ({
      id: v.id,
      display_name: v.display_name,
      language_code: v.language_code,
      gender: v.gender,
      model: v.model,
    })), null, 2));
    return;
  }

  if (!existsSync(args.manifestPath)) {
    throw new Error(`Finner ikke manifestfil: ${args.manifestPath}`);
  }
  const manifest = JSON.parse(readFileSync(args.manifestPath, 'utf8'));
  const batches = manifest.batches || [];
  const selected = args.allBatches
    ? batches
    : batches.filter(b => args.batchIds.includes(b.batchId));

  if (!selected.length) {
    const available = batches.map(b => b.batchId).join(', ');
    throw new Error(`Ingen bolk valgt. Bruk --batch <id> eller --all-batches. Tilgjengelige: ${available}`);
  }

  const voice = await ensureDesignedVoice({
    apiKey,
    voiceId: args.voiceId,
    voiceName: args.voiceName,
    model: args.model,
  });
  console.log(`Bruker stemme: ${voice.display_name} (${voice.id}${voice.created ? ', nyopprettet' : ', lagret'})`);

  const outDir = args.outDir || dirname(args.manifestPath);
  for (const batch of selected) {
    const text = resolveBatchText(batch, args.manifestPath);
    const wavPath = join(outDir, `${batch.batchId}.wav`);
    console.log(`Genererer ${batch.batchId} (${batch.items.length} ord) via ${args.model}...`);
    const synth = await synthesizeBatchWav({
      apiKey,
      text,
      voiceId: voice.id,
      outputPath: wavPath,
      model: args.model,
      style: args.style,
    });
    const durationSec = probeDurationSec(wavPath);
    console.log(
      `Lagret ${wavPath} (${(synth.bytes / (1024 * 1024)).toFixed(2)} MB, ${durationSec.toFixed(1)} s, ${synth.mimeType}).`,
    );

    if (args.dryRunSplit || args.split) {
      const splitResult = splitBatchAudio({
        inputPath: wavPath,
        batchId: batch.batchId,
        manifestPath: args.manifestPath,
        sourceName: args.sourceName,
        silenceDb: args.silenceDb,
        minSilenceSec: args.minSilenceSec,
        dryRun: args.dryRunSplit && !args.split,
      });
      const matchedCount = splitResult?.count ?? splitResult?.exported ?? splitResult?.segments?.length ?? batch.items.length;
      if (args.dryRunSplit && !args.split) {
        console.log(`Tørrkjøring OK for ${batch.batchId}: ${matchedCount} segmenter matchet eksakt.`);
      } else {
        console.log(`Klippet og synkroniserte ${matchedCount} lydfiler for ${batch.batchId}.`);
      }
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(err => {
    console.error(err?.message || err);
    process.exit(1);
  });
}
