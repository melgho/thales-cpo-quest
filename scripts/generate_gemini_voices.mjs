/**
 * Générateur de voix Gemini 3.8 Flash TTS + Voice Design
 * Crée une voix personnalisée de « Vieux Magicien / Maître du Jeu » pour Jean Potage
 * et pré-génère tous les fichiers audio du jeu dans public/audio/.
 *
 * Usage :
 *   $env:GEMINI_API_KEY="AIza..." ; node scripts/generate_gemini_voices.mjs
 *   (ou placer GEMINI_API_KEY=... dans .env à la racine)
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { PACK_SCENARIOS, JEAN_POTAGE_MOTIVATIONS } from '../public/js/gameData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'public', 'audio');
const VOICE_CONFIG_PATH = path.join(__dirname, 'gemini-voice.json');
const MANIFEST_PATH = path.join(AUDIO_DIR, 'manifest.json');

const HURRY_UP_LINES = [
  'Allez, faites vite ! Plus que dix secondes au chrono, le COMEX n’attend pas !',
  'Dépêchez-vous ! Il ne reste plus que dix secondes pour poser votre carte !',
  'Tic-tac, tic-tac… on choisit sa carte avant le Check automatique !',
  'Allez les acheteurs, dix secondes ! Même en négociation, il faut savoir trancher !'
];

function loadApiKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  if (process.env.GOOGLE_API_KEY) return process.env.GOOGLE_API_KEY.trim();
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*(?:GEMINI_API_KEY|GOOGLE_API_KEY)\s*=\s*["']?([^"'\s#]+)["']?/);
      if (m) return m[1].trim();
    }
  }
  return '';
}

function normalizeForFrenchSpeech(text) {
  return String(text || '')
    .replace(/\[\[([A-Za-z0-9]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/[«»"]/g, '')
    .replace(/©/g, '')
    .replace(/Δ1/g, 'Delta 1')
    .replace(/Δ2/g, 'Delta 2')
    .replace(/Δ3/g, 'Delta 3')
    .replace(/\bM€/g, "millions d'euros")
    .replace(/\bpts\b/g, 'points')
    .replace(/\bPIMM\b/g, 'Pimme')
    .replace(/\bIRMM\b/g, 'I R M M')
    .replace(/\bTDHA\b/g, 'T D H A')
    .replace(/\bSRL\b/g, 'S R L')
    .replace(/\bTRL\b/g, 'T R L')
    .replace(/\bRFAR\b/g, 'R F A R')
    .replace(/\bPLM\b/g, 'P L M')
    .replace(/\bERP\b/g, 'E R P')
    .replace(/\bS2C\b/g, 'S 2 C')
    .replace(/\bDRF\b/g, 'D R F')
    .replace(/\bCPO\b/g, 'C P O')
    .replace(/\bCm\b/g, 'C m')
    .replace(/\s+/g, ' ')
    .trim();
}

async function ensureWizardVoice(ai) {
  if (fs.existsSync(VOICE_CONFIG_PATH)) {
    const existing = JSON.parse(fs.readFileSync(VOICE_CONFIG_PATH, 'utf8'));
    if (existing?.voiceId) {
      console.log(`🧙 Voix magicien existante réutilisée : ${existing.voiceId}`);
      return existing.voiceId;
    }
  }

  console.log('✨ Création de la voix personnalisée « Vieux Magicien des Achats » via Gemini Voice Design...');
  const createdVoice = await ai.voices.create({
    store: true,
    voice: {
      model: 'gemini-3.8-flash-tts',
      type: 'prompted',
      display_name: 'Jean Potage — Vieux Magicien des Achats',
      gender: 'male',
      language_code: 'fr-FR',
      prompted: {
        input:
          'An elderly, charismatic French wizard and tabletop game master in his late 70s, with a deep, warm, slightly raspy and gravelly theatrical voice, speaking with mischievous wisdom, dramatic flair, and playful irony like a beloved fantasy RPG narrator.'
      }
    }
  });

  const voiceId = createdVoice.id;
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  fs.writeFileSync(
    VOICE_CONFIG_PATH,
    JSON.stringify(
      {
        voiceId,
        model: 'gemini-3.8-flash-tts',
        displayName: 'Jean Potage — Vieux Magicien des Achats',
        createdAt: new Date().toISOString()
      },
      null,
      2
    )
  );

  if (createdVoice.sample_audio?.data) {
    fs.writeFileSync(
      path.join(AUDIO_DIR, 'jp-preview.wav'),
      Buffer.from(createdVoice.sample_audio.data, 'base64')
    );
  }

  console.log(`✅ Voix magicien créée et sauvegardée : ${voiceId}`);
  return voiceId;
}

async function synthesizeClip(ai, voiceId, clipId, text, style, model = 'gemini-3.8-flash-tts') {
  const outPath = path.join(AUDIO_DIR, `${clipId}.wav`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 2000 && !process.argv.includes('--force')) {
    console.log(`⏭️  ${clipId}.wav déjà présent`);
    return { ok: true, model };
  }

  const clean = normalizeForFrenchSpeech(text);
  console.log(`🎙️  Génération ${clipId}.wav (${model}) ...`);
  const interaction = await ai.interactions.create({
    model,
    input: [
      {
        type: 'user_input',
        content: [
          {
            type: 'text',
            text: clean,
            annotations: [
              {
                type: 'speech_metadata',
                style
              }
            ]
          }
        ]
      }
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [{ voice: voiceId }]
    }
  });

  if (!interaction.output_audio?.data) {
    throw new Error(`Aucun audio retourné pour ${clipId}`);
  }
  const buf = Buffer.from(interaction.output_audio.data, 'base64');
  fs.writeFileSync(outPath, buf);
  console.log(`   ✅ ${clipId}.wav (${Math.round(buf.length / 1024)} Ko)`);
  return { ok: true, model };
}

function saveManifest(voiceId) {
  const files = fs
    .readdirSync(AUDIO_DIR)
    .filter((f) => f.endsWith('.wav') && f !== 'jp-preview.wav')
    .map((f) => f.replace(/\.wav$/i, ''))
    .sort();
  fs.writeFileSync(
    MANIFEST_PATH,
    JSON.stringify(
      {
        engine: 'gemini-3.8-flash-tts',
        voiceId,
        persona: 'Jean Potage — Vieux Magicien des Achats',
        format: 'wav',
        clips: files,
        updatedAt: new Date().toISOString()
      },
      null,
      2
    )
  );
  return files.length;
}

async function main() {
  const apiKey = loadApiKey();
  if (!apiKey) {
    console.error('❌ GEMINI_API_KEY manquante. Définissez GEMINI_API_KEY dans votre environnement ou dans .env');
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey, httpOptions: { apiVersion: 'v1beta' } });
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const voiceId = await ensureWizardVoice(ai);

  const jobs = [];

  // 1. PRIORITÉ : les verdicts ironiques / bienveillants de Jean Potage (good, medium, bad, check)
  const verdictStyles = {
    good: 'elderly French wizard game master, genuinely impressed, warm booming praise with theatrical delight',
    medium: 'elderly French wizard game master, knowing wise chuckle, encouraging yet playfully demanding',
    bad: 'elderly French wizard game master, mischievous ironic teasing, amused theatrical sigh, warm encouragement at the end',
    check: 'elderly French wizard game master, amused mysterious half-whisper, playful irony about diplomatic silence'
  };

  for (const [bucket, lines] of Object.entries(JEAN_POTAGE_MOTIVATIONS)) {
    lines.forEach((tpl, idx) => {
      const genericLine = tpl.replace(/\{name\}/g, 'cher stratège');
      jobs.push({
        id: `verdict-${bucket}-${idx}`,
        text: genericLine,
        style: verdictStyles[bucket]
      });
    });
  }

  // 2. Les 4 relances "Allez, faites vite !"
  HURRY_UP_LINES.forEach((line, idx) => {
    jobs.push({
      id: `hurry-${idx}`,
      text: line,
      style:
        'elderly French wizard game master, playfully urgent and energetic, mischievous grin in the voice, dramatic tabletop countdown tension'
    });
  });

  // 3. Toutes les 25 questions du jeu (tous les 5 packs)
  for (const scenarios of Object.values(PACK_SCENARIOS)) {
    for (const s of scenarios) {
      jobs.push({
        id: `q-${s.id}`,
        text: `${s.title}. ${s.question}`,
        style:
          'elderly French fantasy wizard game master, warm, theatrical, slightly raspy and mysterious, engaging storytelling cadence with subtle dramatic emphasis'
      });
    }
  }

  let activeModel = process.argv.includes('--lite') ? 'gemini-3.8-flash-lite-tts' : 'gemini-3.8-flash-tts';
  for (const job of jobs) {
    try {
      await synthesizeClip(ai, voiceId, job.id, job.text, job.style, activeModel);
      saveManifest(voiceId);
    } catch (err) {
      const msg = String(err?.message || err);
      if (msg.includes('429') && activeModel === 'gemini-3.8-flash-tts') {
        console.log('⚡ Quota flash-tts atteint, bascule automatique sur gemini-3.8-flash-lite-tts avec la même voix magicien...');
        activeModel = 'gemini-3.8-flash-lite-tts';
        try {
          await synthesizeClip(ai, voiceId, job.id, job.text, job.style, activeModel);
          saveManifest(voiceId);
        } catch (err2) {
          saveManifest(voiceId);
          throw err2;
        }
      } else {
        saveManifest(voiceId);
        throw err;
      }
    }
  }

  const count = saveManifest(voiceId);
  console.log(`\n🎉 Terminé ! ${count} clips audio Gemini générés dans public/audio/`);
}

main().catch((err) => {
  console.error('❌ Erreur génération Gemini TTS :', err?.message || err);
  process.exit(1);
});
