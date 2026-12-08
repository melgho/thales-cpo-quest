/**
 * Moteur Audio complet pour « THALES — CPO Card Game »
 * - Effets sonores synthétisés (Web Audio API, zéro fichier externe) :
 *   distribution de carte, pose sur le tapis, double-tap Check, révélation, tic-tac fin de chrono
 * - Voix française de Jean Potage (Web Speech API) :
 *   lecture des questions (déclenche le chrono à la fin), relances « Allez, faites vite ! » et commentaires
 * - Contrôles indépendants : mute Effets / mute Voix JP
 */

const HURRY_UP_LINES = [
  'Allez, faites vite ! Plus que dix secondes au chrono, le COMEX n’attend pas !',
  'Dépêchez-vous ! Il ne reste plus que dix secondes pour poser votre carte !',
  'Tic-tac, tic-tac… on choisit sa carte avant le Check automatique !',
  'Allez les acheteurs, dix secondes ! Même en négociation, il faut savoir trancher !'
];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.sfxMuted = false;
    this.voiceMuted = false;
    this.hurryIdx = 0;
    this.preferredVoice = null;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices() || [];
        // Privilégie une voix française naturelle (masculine si disponible)
        this.preferredVoice =
          voices.find((v) => v.lang.toLowerCase().startsWith('fr') && /henri|paul|thomas|antoine|nicolas|male/i.test(v.name)) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('fr-fr')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('fr')) ||
          null;
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  ensureContext() {
    if (this.sfxMuted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setSfxMuted(muted) {
    this.sfxMuted = Boolean(muted);
  }

  setVoiceMuted(muted) {
    this.voiceMuted = Boolean(muted);
    if (this.voiceMuted) this.stopSpeech();
  }

  stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  /**
   * Effet : carte qui glisse / se distribue (bruit blanc filtré court)
   */
  playCardDeal() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const duration = 0.09;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + duration);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  /**
   * Effet : carte posée sur le tapis (claquement doux + légère résonance)
   */
  playCardPlace() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.08);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);

    // Petit frottement papier
    this.playCardDeal();
  }

  /**
   * Effet : "Check" poker (double-tap sec sur le rebord bois de la table)
   */
  playCheck() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    [0, 0.13].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now + offset);
      osc.frequency.exponentialRampToValueAtTime(65, now + offset + 0.06);
      gain.gain.setValueAtTime(0.32, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.075);
    });
  }

  /**
   * Effet : révélation des cartes (joyeux / neutre / ironique)
   */
  playReveal(quality = 'medium') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes =
      quality === 'good'
        ? [523.25, 659.25, 783.99] // Do-Mi-Sol
        : quality === 'bad'
        ? [311.13, 277.18, 220.0] // Descendant ludique
        : [440, 523.25]; // Neutre

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = quality === 'bad' ? 'sawtooth' : 'triangle';
      const t = now + i * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(quality === 'bad' ? 0.1 : 0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.23);
    });
  }

  /**
   * Effet : tic-tac discret dans les 5 dernières secondes
   */
  playTimerTick() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  /**
   * Fait parler Jean Potage en français et appelle onDone dès qu'il a fini (ou immédiatement si muet)
   */
  speak(text, onDone = null) {
    const done = (() => {
      let called = false;
      return () => {
        if (!called) {
          called = true;
          if (onDone) onDone();
        }
      };
    })();

    if (this.voiceMuted || typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      done();
      return;
    }

    this.stopSpeech();
    const clean = String(text)
      .replace(/\[\[([A-Za-z0-9]+)\|([^\]]+)\]\]/g, '$2')
      .replace(/[«»"]/g, '')
      .replace(/©/g, '')
      .trim();

    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'fr-FR';
    utter.rate = 1.05;
    utter.pitch = 0.96;
    if (this.preferredVoice) utter.voice = this.preferredVoice;

    // Sécurité anti-blocage si le navigateur ne déclenche pas onend
    const maxMs = Math.max(4500, Math.min(18000, clean.length * 75));
    const safetyTimer = setTimeout(done, maxMs);

    utter.onend = () => {
      clearTimeout(safetyTimer);
      done();
    };
    utter.onerror = () => {
      clearTimeout(safetyTimer);
      done();
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch {
      clearTimeout(safetyTimer);
      done();
    }
  }

  /**
   * Relance orale de Jean Potage quand il reste peu de temps
   */
  speakHurryUp() {
    const line = HURRY_UP_LINES[this.hurryIdx % HURRY_UP_LINES.length];
    this.hurryIdx += 1;
    this.speak(line);
    return line;
  }
}
