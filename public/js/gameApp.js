/**
 * Moteur de Jeu Final Table « THALES CPO QUEST »
 * - Pack Unitaire vs Full Pack
 * - Difficulté des questions (Facile / Moyenne / Difficile)
 * - Nombre de joueurs par table configurable (2 à 6)
 * - Jean Potage Dealer au centre en haut qui distribue les cartes vers les joueurs autour de la table ovale
 */

import {
  GLOSSARY,
  PACKS,
  PACK_SCENARIOS,
  VIRTUAL_CLASSMATES,
  JEAN_POTAGE_MOTIVATIONS,
  DIFFICULTY_PROFILES,
  getCharacterPortraitSvg
} from './gameData.js';
import { SoundEngine } from './soundEngine.js';

const sound = new SoundEngine();

const setupScreen = document.getElementById('setup-screen');
const playScreen = document.getElementById('play-screen');
const dealLayer = document.getElementById('deal-layer');
const playerNameInput = document.getElementById('player-name-input');
const btnTableVirtual = document.getElementById('btn-table-virtual');
const btnTableRoom = document.getElementById('btn-table-room');
const roomCodeWrap = document.getElementById('room-code-wrap');
const btnRoomCreate = document.getElementById('btn-room-create');
const btnRoomJoin = document.getElementById('btn-room-join');
const roomNameInput = document.getElementById('room-name-input');
const roomCodeInput = document.getElementById('room-code-input');
const btnGenCode = document.getElementById('btn-gen-code');
const setupQrWrap = document.getElementById('setup-qr-wrap');
const setupQrImg = document.getElementById('setup-qr-img');
const lanShareBox = document.getElementById('lan-share-box');
const hostConfigWrap = document.getElementById('host-config-wrap');
const packsPicker = document.getElementById('packs-picker');
const btnStartGame = document.getElementById('btn-start-game');

const hudRoomBadge = document.getElementById('hud-room-badge');
const hudLeader = document.getElementById('hud-leader');
const hudDiffTag = document.getElementById('hud-diff-tag');
const hudTurn = document.getElementById('hud-turn');
const hudBudget = document.getElementById('hud-budget');
const btnMuteSfx = document.getElementById('btn-mute-sfx');
const btnMuteVoice = document.getElementById('btn-mute-voice');
const btnPauseTimer = document.getElementById('btn-pause-timer');
const btnMenu = document.getElementById('btn-menu');

const lobbyBox = document.getElementById('lobby-box');
const lobbyQrImg = document.getElementById('lobby-qr-img');
const lobbyRoomNameEl = document.getElementById('lobby-room-name');
const lobbyCodeEl = document.getElementById('lobby-code');
const lobbyRemainingEl = document.getElementById('lobby-remaining');
const btnCopyInvite = document.getElementById('btn-copy-invite');
const btnForceStart = document.getElementById('btn-force-start');

const dealerPortraitEl = document.getElementById('dealer-portrait');
const myPortraitRingEl = document.getElementById('my-portrait-ring');
const myPortraitEl = document.getElementById('my-portrait');
const myTimerBadgeEl = document.getElementById('my-timer-badge');
const btnCheck = document.getElementById('btn-check');

const masterSpeech = document.getElementById('master-speech');
const masterDeck = document.getElementById('master-deck');
const deckCount = document.getElementById('deck-count');

const seatOrder = ['tl', 'tr', 'ml', 'mr', 'bl'];
const seatEls = {
  tl: document.getElementById('seat-tl'),
  tr: document.getElementById('seat-tr'),
  ml: document.getElementById('seat-ml'),
  mr: document.getElementById('seat-mr'),
  bl: document.getElementById('seat-bl')
};

const tableDropsEl = document.getElementById('table-drops');
const situationBox = document.getElementById('situation-box');
const turnPackPill = document.getElementById('turn-pack-pill');
const turnTitle = document.getElementById('turn-title');
const turnContext = document.getElementById('turn-context');
const turnQuestion = document.getElementById('turn-question');
const mySeatName = document.getElementById('my-seat-name');
const myHandCount = document.getElementById('my-hand-count');
const choicesGrid = document.getElementById('choices-grid');

const debriefBar = document.getElementById('debrief-bar');
const debriefDeltas = document.getElementById('debrief-deltas');
const debriefText = document.getElementById('debrief-text');
const btnNextTurn = document.getElementById('btn-next-turn');

const finalCard = document.getElementById('final-card');
const finalProfileTitle = document.getElementById('final-profile-title');
const finalProfileDesc = document.getElementById('final-profile-desc');
const recoGoodList = document.getElementById('reco-good-list');
const recoImproveList = document.getElementById('reco-improve-list');
const btnPlayAgain = document.getElementById('btn-play-again');

const leaderboardList = document.getElementById('leaderboard-list');

const tooltipEl = document.getElementById('glossary-tooltip');
const tooltipTitleEl = document.getElementById('tooltip-title');
const tooltipBodyEl = document.getElementById('tooltip-body');

let selectedPackId = 'risques'; // 'risques' | 'digital' | 'srm' | 'innovation' | 'full'
let selectedDifficulty = 'easy'; // 'easy' | 'medium' | 'hard'
let selectedLength = 3;
let selectedPlayerCount = 4; // 2..6
let selectedTable = 'virtual';
let roomAction = 'create'; // 'create' | 'join'
const TURN_SECONDS = 30;
let pollTimer = null;
let countdownTimer = null;
let dealTimers = [];
let botTimers = [];
let state = null;
const SEEN_QUESTIONS_KEY = 'thales_cpo_seen_q_v1';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function hashSeed(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(arr, rng = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadSeenQuestionIds() {
  try {
    const raw = localStorage.getItem(SEEN_QUESTIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function markQuestionSeen(id) {
  if (!id) return;
  try {
    const seen = loadSeenQuestionIds();
    seen.add(id);
    const allCount = Object.values(PACK_SCENARIOS).reduce((acc, list) => acc + list.length, 0);
    if (seen.size >= allCount) {
      localStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify([id]));
    } else {
      localStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify([...seen]));
    }
  } catch {
    // ignore storage errors
  }
}

function createJokeDecks() {
  const decks = {};
  for (const [bucket, list] of Object.entries(JEAN_POTAGE_MOTIVATIONS)) {
    decks[bucket] = shuffleWithRng(list.map((_, i) => i));
  }
  return decks;
}

function renderChipHtml(amount, { prefix = '', size = 'sm', tone = 'gold', showLabel = true } = {}) {
  const sign = prefix === '+' && amount > 0 ? '+' : '';
  const unit = showLabel ? (Math.abs(amount) > 1 ? ' jetons' : ' jeton') : '';
  return `<span class="chip-pill chip-${tone} chip-${size}"><span class="poker-chip" aria-hidden="true">${sign}${amount}</span>${unit ? `<span class="chip-unit">${unit}</span>` : ''}</span>`;
}

function pointsForQuality(q) {
  if (q === 'good') return 15;
  if (q === 'medium') return 8;
  return 2;
}

function nextMotivation(quality, playerName) {
  const bucket = JEAN_POTAGE_MOTIVATIONS[quality] ? quality : 'medium';
  const list = JEAN_POTAGE_MOTIVATIONS[bucket];
  if (!state.jokeDecks) state.jokeDecks = createJokeDecks();
  if (!state.jokeDecks[bucket] || state.jokeDecks[bucket].length === 0) {
    // Si toutes les blagues du bucket ont été utilisées dans une longue partie, on pioche sans remettre la dernière
    const lastIdx = state.lastJokeIdx?.[bucket];
    const pool = list.map((_, i) => i).filter((i) => i !== lastIdx);
    state.jokeDecks[bucket] = shuffleWithRng(pool.length ? pool : list.map((_, i) => i));
  }
  const idx = state.jokeDecks[bucket].shift();
  if (!state.lastJokeIdx) state.lastJokeIdx = {};
  state.lastJokeIdx[bucket] = idx;
  return {
    text: list[idx].replace('{name}', playerName),
    clipId: `verdict-${bucket}-${idx}`
  };
}

function formatWithTooltips(rawText) {
  return rawText.replace(/\[\[([A-Za-z0-9]+)\|([^\]]+)\]\]/g, (_, key, label) => {
    return `<span class="term-tip" data-term="${key}">${label}</span>`;
  });
}

// Infobulles au survol
document.addEventListener('mouseover', (e) => {
  const tip = e.target.closest('.term-tip');
  if (!tip) return;
  const entry = GLOSSARY[tip.dataset.term];
  if (!entry) return;
  tooltipTitleEl.textContent = entry.title;
  tooltipBodyEl.textContent = entry.body;
  tooltipEl.classList.remove('hidden');
  positionTooltip(e);
});
document.addEventListener('mousemove', (e) => {
  if (!tooltipEl.classList.contains('hidden')) positionTooltip(e);
});
document.addEventListener('mouseout', (e) => {
  if (e.target.closest('.term-tip')) tooltipEl.classList.add('hidden');
});

function positionTooltip(e) {
  const pad = 14;
  const w = tooltipEl.offsetWidth || 280;
  const h = tooltipEl.offsetHeight || 90;
  let left = e.clientX + pad;
  let top = e.clientY + pad;
  if (left + w > window.innerWidth - 10) left = e.clientX - w - pad;
  if (top + h > window.innerHeight - 10) top = e.clientY - h - pad;
  tooltipEl.style.left = `${Math.max(8, left)}px`;
  tooltipEl.style.top = `${Math.max(8, top)}px`;
}

// Lance 1 carte volante depuis la pioche de Jean Potage vers un élément cible
function flyCardFromDealer(targetEl, tilt = 0) {
  const deckRect = masterDeck.getBoundingClientRect();
  if (!deckRect.width || !targetEl) return;
  const tr = targetEl.getBoundingClientRect();
  const card = document.createElement('div');
  card.className = 'flying-card';
  card.style.left = `${deckRect.left}px`;
  card.style.top = `${deckRect.top}px`;
  dealLayer.appendChild(card);

  const dx = tr.left + tr.width / 2 - (deckRect.left + 20);
  const dy = tr.top + tr.height / 2 - (deckRect.top + 26);

  requestAnimationFrame(() => {
    card.style.transform = `translate(${dx}px, ${dy}px) rotate(${tilt}deg) scale(0.85)`;
    card.style.opacity = '0.18';
  });
  setTimeout(() => card.remove(), 460);
}

const PUBLIC_GAME_URL = 'https://thales-cpo-quest.onrender.com';

function generateRoomCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function getInviteLink(code, roomName = '') {
  const nameParam = roomName ? `&name=${encodeURIComponent(roomName)}` : '';
  return `${PUBLIC_GAME_URL}/?room=${encodeURIComponent(code)}${nameParam}`;
}

function getQrUrl(targetUrl, size = 160) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=6&data=${encodeURIComponent(targetUrl)}`;
}

async function copyInviteLink(code, btnEl, roomName = '') {
  const link = getInviteLink(code, roomName);
  try {
    await navigator.clipboard.writeText(link);
    if (btnEl) {
      const prev = btnEl.textContent;
      btnEl.textContent = '✅ Lien copié !';
      setTimeout(() => { btnEl.textContent = prev; }, 1800);
    }
  } catch {
    prompt('Copiez ce lien pour inviter les autres joueurs :', link);
  }
}

// Affiche le QR Code scannable pointant toujours vers l'adresse en ligne Render
function loadLanShareInfo() {
  const code = (roomCodeInput.value || '4829').trim().toUpperCase();
  const rName = (roomNameInput.value || 'Table Thales').trim();
  const link = getInviteLink(code, rName);
  if (setupQrImg) setupQrImg.src = getQrUrl(link, 120);
  lanShareBox.innerHTML = `📱 Scannez le QR Code ou ouvrez : <code>${link}</code>`;
}

function setRoomAction(action) {
  roomAction = action;
  btnRoomCreate.classList.toggle('active', action === 'create');
  btnRoomJoin.classList.toggle('active', action === 'join');
  btnGenCode.classList.toggle('hidden', action === 'join');
  setupQrWrap.classList.toggle('hidden', action === 'join');
  hostConfigWrap.classList.toggle('hidden', selectedTable === 'room' && action === 'join');
  btnStartGame.textContent =
    selectedTable === 'room' && action === 'join' ? '🔑 Rejoindre la salle' : '🃏 S’asseoir à la table';
  if (action === 'create') loadLanShareInfo();
}

// Setup UI : 4 Packs + Full Pack en un seul sélecteur direct
function renderPacksPicker() {
  const allOptions = [
    ...PACKS,
    {
      id: 'full',
      icon: '🃏',
      name: 'Full Pack (Les 5 thèmes mélangés)',
      color: '#F59E0B',
      short: 'Combine Risques IRMM, Digital TDHA, SRM PRIME©, Co-Innovation Δ1 & Histoire des Achats.',
      isFull: true
    }
  ];
  packsPicker.innerHTML = allOptions
    .map(
      (p) => `
      <button type="button" class="pack-card ${p.isFull ? 'full-pack-card' : ''} ${p.id === selectedPackId ? 'selected' : ''}" data-pack="${p.id}" style="--pack-color:${p.color}">
        <strong>${p.icon} ${p.name}</strong>
        <p>${p.short}</p>
      </button>
    `
    )
    .join('');
  packsPicker.querySelectorAll('.pack-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPackId = btn.dataset.pack;
      renderPacksPicker();
    });
  });
}

document.querySelectorAll('.cnt-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedPlayerCount = Number(btn.dataset.cnt);
    document.querySelectorAll('.cnt-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

document.querySelectorAll('.len-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedLength = Number(btn.dataset.len);
    document.querySelectorAll('.len-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

document.querySelectorAll('.diff-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedDifficulty = btn.dataset.diff;
    document.querySelectorAll('.diff-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

btnTableVirtual.addEventListener('click', () => {
  selectedTable = 'virtual';
  btnTableVirtual.classList.add('active');
  btnTableRoom.classList.remove('active');
  roomCodeWrap.classList.add('hidden');
  hostConfigWrap.classList.remove('hidden');
  btnStartGame.textContent = '🃏 S’asseoir à la table';
});

btnGenCode.addEventListener('click', () => {
  roomCodeInput.value = generateRoomCode();
  loadLanShareInfo();
});
roomCodeInput.addEventListener('input', loadLanShareInfo);
roomNameInput.addEventListener('input', loadLanShareInfo);
btnRoomCreate.addEventListener('click', () => setRoomAction('create'));
btnRoomJoin.addEventListener('click', () => setRoomAction('join'));

btnTableRoom.addEventListener('click', () => {
  selectedTable = 'room';
  btnTableRoom.classList.add('active');
  btnTableVirtual.classList.remove('active');
  roomCodeWrap.classList.remove('hidden');
  setRoomAction(roomAction);
});

function buildRounds(packId, length, roomSeed = null) {
  const allPackIds = ['risques', 'digital', 'srm', 'innovation', 'histoire'];
  const rng = roomSeed ? makeRng(hashSeed(`rounds-${roomSeed}-${packId}`)) : Math.random;
  const seen = roomSeed ? new Set() : loadSeenQuestionIds();

  const pickPrioritizingUnseen = (items) => {
    const unseen = shuffleWithRng(items.filter((q) => !seen.has(q.id)), rng);
    const already = shuffleWithRng(items.filter((q) => seen.has(q.id)), rng);
    return [...unseen, ...already];
  };

  let orderedPool = [];
  if (packId !== 'full') {
    const primary = pickPrioritizingUnseen(PACK_SCENARIOS[packId] || []);
    const others = pickPrioritizingUnseen(
      allPackIds.filter((pid) => pid !== packId).flatMap((pid) => PACK_SCENARIOS[pid] || [])
    );
    orderedPool = [...primary, ...others];
  } else {
    const perPack = allPackIds.map((pid) => pickPrioritizingUnseen(PACK_SCENARIOS[pid] || []));
    const maxLen = Math.max(...perPack.map((a) => a.length));
    for (let i = 0; i < maxLen; i++) {
      const slice = [];
      for (const arr of perPack) {
        if (arr[i]) slice.push(arr[i]);
      }
      orderedPool.push(...shuffleWithRng(slice, rng));
    }
  }

  // Mélange aléatoire de l'ordre des 3 cartes pour chaque tour (la bonne carte n'est plus jamais toujours en position 1)
  return orderedPool.slice(0, length).map((scenario, idx) => {
    const cardRng = roomSeed
      ? makeRng(hashSeed(`cards-${roomSeed}-${scenario.id}-${idx}`))
      : Math.random;
    return {
      ...scenario,
      choices: shuffleWithRng(scenario.choices, cardRng)
    };
  });
}

function clearTimers() {
  sound.stopSpeech();
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = null;
  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = null;
  for (const t of dealTimers) clearTimeout(t);
  dealTimers = [];
  for (const t of botTimers) clearTimeout(t);
  botTimers = [];
}

function getTimerVisual(sec) {
  const pct = clamp(sec / TURN_SECONDS, 0, 1);
  const deg = Math.round(pct * 360);
  const color = sec > 12 ? '#10b981' : sec > 5 ? '#f59e0b' : '#ef4444';
  const cls = sec > 12 ? '' : sec > 5 ? 'warn' : 'danger';
  return { deg, color, cls };
}

async function startGame() {
  clearTimers();
  const playerName = (playerNameInput.value || '').trim() || 'CPO Étudiant';
  const diff = DIFFICULTY_PROFILES[selectedDifficulty] || DIFFICULTY_PROFILES.easy;
  const length = selectedLength;
  let roomCode = (roomCodeInput.value || '4829').trim().toUpperCase();
  let roomName = (roomNameInput.value || `Salle ${roomCode}`).trim();
  let playerId = `me-${Date.now()}`;
  let players = [];

  let roomData = null;
  if (selectedTable === 'room') {
    try {
      const res = await fetch('/api/room/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomCode,
          roomName,
          isCreator: roomAction === 'create',
          playerName,
          packId: selectedPackId,
          difficulty: selectedDifficulty,
          length,
          maxPlayers: selectedPlayerCount
        })
      });
      const data = await res.json();
      if (data.ok) {
        playerId = data.playerId;
        roomData = data.room;
        roomCode = roomData.code;
        roomName = roomData.roomName || roomName;
        players = roomData.players.slice(0, roomData.maxPlayers).map((p) => ({ ...p, points: p.score || 0 }));
      }
    } catch {
      // fallback
    }
  }

  const effectivePackId = roomData ? roomData.packId : selectedPackId;
  const effectiveDiffKey = roomData ? roomData.difficulty : selectedDifficulty;
  const effectiveLength = roomData ? roomData.length : length;
  const effectiveMaxPlayers = roomData ? roomData.maxPlayers : selectedPlayerCount;
  const effectiveDiff = DIFFICULTY_PROFILES[effectiveDiffKey] || diff;

  if (players.length === 0) {
    const botCount = clamp(selectedPlayerCount - 1, 1, VIRTUAL_CLASSMATES.length);
    players = [
      { id: playerId, name: playerName, portrait: 'player', points: 0, timer: TURN_SECONDS, dealtCards: 0 },
      ...VIRTUAL_CLASSMATES.slice(0, botCount).map((b) => ({ id: b.id, name: b.name, portrait: b.portrait, points: 0, timer: TURN_SECONDS, dealtCards: 0 }))
    ];
  } else {
    players = players.map((p, i) => ({
      ...p,
      portrait: p.id === playerId ? 'player' : VIRTUAL_CLASSMATES[i % VIRTUAL_CLASSMATES.length].portrait,
      timer: TURN_SECONDS,
      dealtCards: 0
    }));
  }

  const rounds = buildRounds(
    effectivePackId,
    effectiveLength,
    selectedTable === 'room' ? roomCode : null
  );
  sound.resetHurryDeck();
  const packInfo = PACKS.find((p) => p.id === effectivePackId);
  const baseBudget = effectiveLength === 3 ? 14 : effectiveLength === 6 ? 26 : 38;
  const budget = Math.max(10, baseBudget + effectiveDiff.budgetDelta);

  state = {
    playerId,
    playerName,
    tableType: selectedTable,
    roomCode,
    roomName,
    maxPlayers: effectiveMaxPlayers,
    packId: effectivePackId,
    difficulty: effectiveDiff,
    packName: effectivePackId === 'full' ? '🃏 Full Pack' : `${packInfo.icon} ${packInfo.name}`,
    rounds,
    roundIndex: 0,
    budget,
    maturity: 52,
    netValue: 0.6,
    resilience: 55,
    srm: 50,
    history: [],
    jokeDecks: createJokeDecks(),
    lastJokeIdx: {},
    phase: selectedTable === 'room' && roomData && !roomData.started ? 'lobby' : 'dealing',
    timerPaused: false,
    myChoiceIdx: null,
    myDealtCount: 0,
    players,
    roundSubmissions: {}
  };

  setupScreen.classList.add('hidden');
  playScreen.classList.remove('hidden');
  tableDropsEl.innerHTML = '';

  mySeatName.textContent = `⭐ ${state.playerName}`;
  dealerPortraitEl.innerHTML = `<div class="portrait-inner">${getCharacterPortraitSvg('jp')}</div>`;
  myPortraitEl.innerHTML = getCharacterPortraitSvg('player');
  hudDiffTag.textContent = effectiveDiff.label;

  if (selectedTable === 'room') {
    hudRoomBadge.textContent = `🔑 ${roomName} · Code ${roomCode}`;
    hudRoomBadge.classList.remove('hidden');
    startRoomPolling();
  } else {
    hudRoomBadge.classList.add('hidden');
  }

  if (state.phase === 'lobby') {
    renderLobby();
  } else {
    startRound();
  }
}

function renderLobby() {
  lobbyBox.classList.remove('hidden');
  situationBox.classList.add('hidden');
  choicesGrid.classList.add('hidden');
  debriefBar.classList.add('hidden');
  finalCard.classList.add('hidden');
  tableDropsEl.innerHTML = '';

  const seated = state.players.length;
  const remaining = Math.max(0, state.maxPlayers - seated);
  lobbyRoomNameEl.textContent = state.roomName;
  lobbyCodeEl.textContent = state.roomCode;
  if (lobbyQrImg) {
    const qrSrc = getQrUrl(getInviteLink(state.roomCode, state.roomName), 180);
    if (lobbyQrImg.dataset.qrSrc !== qrSrc) {
      lobbyQrImg.dataset.qrSrc = qrSrc;
      lobbyQrImg.src = qrSrc;
    }
  }
  lobbyRemainingEl.textContent = `${seated} / ${state.maxPlayers} joueur${seated > 1 ? 's' : ''} assis · ${remaining} place${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}`;
  masterSpeech.textContent = `Salle « ${state.roomName} » (Code ${state.roomCode}) ouverte ! Scannez le QR Code — ${remaining} place${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}.`;

  renderSeatsAndDrops();
  renderLeaderboardAndHUD();
}

function startRoomPolling() {
  pollTimer = setInterval(async () => {
    if (!state || state.tableType !== 'room' || state.phase === 'final') return;
    try {
      const res = await fetch(`/api/room/state?code=${encodeURIComponent(state.roomCode)}&playerId=${encodeURIComponent(state.playerId)}`);
      const data = await res.json();
      if (!data.ok) return;
      const room = data.room;
      state.maxPlayers = room.maxPlayers || state.maxPlayers;
      state.players = room.players.slice(0, state.maxPlayers).map((p, i) => {
        const existing = state.players.find((x) => x.id === p.id);
        return {
          ...p,
          portrait: p.id === state.playerId ? 'player' : VIRTUAL_CLASSMATES[i % VIRTUAL_CLASSMATES.length].portrait,
          points: existing ? existing.points : 0,
          timer: existing ? existing.timer : TURN_SECONDS,
          dealtCards: existing ? existing.dealtCards : 0
        };
      });

      if (state.phase === 'lobby') {
        if (room.started) {
          lobbyBox.classList.add('hidden');
          startRound();
        } else {
          renderLobby();
        }
        return;
      }

      for (const [pid, sub] of Object.entries(room.submissions || {})) {
        if (!state.roundSubmissions[pid]) state.roundSubmissions[pid] = sub;
      }
      renderSeatsAndDrops();
      renderLeaderboardAndHUD();
      if (state.phase === 'playing' && state.myChoiceIdx !== null && room.allPlayed) {
        revealRound();
      }
    } catch {
      // ignore
    }
  }, 1000);
}

function getLeader() {
  return [...state.players].sort((a, b) => b.points - a.points)[0] || { name: state.playerName, points: 0 };
}

function renderLeaderboardAndHUD() {
  const total = state.rounds.length;
  const leader = getLeader();

  hudTurn.textContent = `${Math.min(state.roundIndex + 1, total)} / ${total}`;
  hudBudget.textContent = `${state.budget} M€`;
  hudLeader.innerHTML = `🏆 Leader : ${leader.name} ${renderChipHtml(leader.points, { size: 'xs', tone: 'gold', showLabel: true })}`;
  deckCount.textContent = `${Math.max(0, total - state.roundIndex)}`;

  const sorted = [...state.players].sort((a, b) => b.points - a.points);
  leaderboardList.innerHTML = sorted
    .map((p, i) => {
      const isMe = p.id === state.playerId;
      const medal = i === 0 ? '👑' : i === 1 ? '🥈' : i === 2 ? '🥉' : '•';
      const tone = i === 0 ? 'gold' : isMe ? 'cyan' : 'emerald';
      return `<div class="lb-row ${i === 0 ? 'lb-top' : ''} ${isMe ? 'lb-me' : ''}"><strong>${medal} ${p.name}</strong>${renderChipHtml(p.points, { size: 'xs', tone, showLabel: true })}</div>`;
    })
    .join('');
}

function renderSeatsAndDrops() {
  const others = state.players.filter((p) => p.id !== state.playerId);
  const leader = getLeader();
  const isRevealed = state.phase === 'revealed';

  const maxOpponentSeats = Math.max(0, (state.maxPlayers || state.players.length) - 1);

  seatOrder.forEach((key, idx) => {
    const p = others[idx];
    const seatEl = seatEls[key];
    if (!p && idx < maxOpponentSeats && state.phase === 'lobby') {
      seatEl.classList.remove('hidden', 'seat-played');
      seatEl.classList.add('seat-empty');
      seatEl.innerHTML = `
        <div class="empty-chair">🪑</div>
        <div class="seat-name">Place libre</div>
        <div class="seat-pts">En attente…</div>
      `;
      return;
    }
    seatEl.classList.remove('seat-empty');
    if (!p) {
      seatEl.classList.add('hidden');
      seatEl.innerHTML = '';
      return;
    }
    seatEl.classList.remove('hidden');
    const sub = state.roundSubmissions[p.id];
    const baseDealt = p.dealtCards ?? 3;
    const remaining = sub && !sub.isCheck ? Math.max(0, baseDealt - 1) : baseDealt;
    const isLead = leader.points > 0 && leader.id === p.id;
    const tv = getTimerVisual(p.timer ?? TURN_SECONDS);
    seatEl.classList.toggle('seat-played', Boolean(sub));
    seatEl.innerHTML = `
      <div class="portrait-ring" data-ring-for="${p.id}" style="--timer-deg:${sub ? 360 : tv.deg}deg; --timer-color:${sub ? '#10b981' : tv.color};">
        <div class="portrait-inner">${getCharacterPortraitSvg(p.portrait || 'sofia')}</div>
      </div>
      <div class="seat-name">${p.name} ${isLead ? '👑' : ''}</div>
      <div class="seat-meta-row">
        <span class="seat-pts">${renderChipHtml(p.points, { size: 'xs', tone: isLead ? 'gold' : 'emerald', showLabel: false })}</span>
        <span class="timer-pill ${sub ? '' : tv.cls}" data-timer-for="${p.id}">${sub ? (sub.isCheck ? '✋ Check' : '✓ Joué') : `⏱ ${p.timer}s`}</span>
      </div>
      <div class="mini-hand" title="${remaining} cartes en main">
        ${Array.from({ length: remaining }).map(() => '<span class="mini-card-back"></span>').join('')}
      </div>
    `;
  });

  updateTimersOnly();

  if (state.phase === 'lobby') {
    myHandCount.textContent = 'En attente…';
    return;
  }

  // Emplacements de cartes sur le tapis vert : mise à jour ciblée par slot pour ne jamais refaire bouger une carte déjà posée
  if (tableDropsEl.children.length !== state.players.length) {
    tableDropsEl.innerHTML = state.players
      .map((p) => `<div class="drop-slot" data-drop-for="${p.id}" data-drop-state="init"></div>`)
      .join('');
  }

  for (const p of state.players) {
    const slot = tableDropsEl.querySelector(`[data-drop-for="${p.id}"]`);
    if (!slot) continue;
    const sub = state.roundSubmissions[p.id];
    const isMe = p.id === state.playerId;

    let nextState = 'empty';
    let html = isMe ? 'Votre carte…' : `${p.name}…`;

    if (sub) {
      if (sub.isCheck) {
        nextState = isRevealed ? 'check-revealed' : 'check';
        html = `<div class="placed-face"><strong>${isMe ? `⭐ ${p.name}` : p.name}</strong>✋ Check (Passé)${isRevealed ? `<br/>${renderChipHtml(0, { prefix: '+', size: 'xs', tone: 'slate', showLabel: true })}` : ''}</div>`;
      } else if (!isMe && !isRevealed) {
        nextState = 'back';
        html = `<div class="placed-back"><span>🂠</span><small>${p.name}</small></div>`;
      } else {
        nextState = isRevealed ? 'face-revealed' : 'face-me';
        const pts = sub.gainedPts ?? 0;
        const chipTone = pts >= 15 ? 'gold' : pts >= 8 ? 'cyan' : 'amber';
        html = `<div class="placed-face"><strong>${isMe ? `⭐ ${p.name}` : p.name}</strong>${sub.choiceTitle}${isRevealed ? `<br/>${renderChipHtml(pts, { prefix: '+', size: 'xs', tone: chipTone, showLabel: true })}` : ''}</div>`;
      }
    }

    if (slot.dataset.dropState !== nextState) {
      slot.dataset.dropState = nextState;
      slot.innerHTML = html;
    }
  }

  const mySub = state.roundSubmissions[state.playerId];
  const myCount = mySub && !mySub.isCheck ? Math.max(0, state.myDealtCount - 1) : state.myDealtCount;
  myHandCount.textContent = `${myCount} ${myCount > 1 ? 'cartes' : 'carte'}`;
}

/**
 * Met à jour uniquement les chronomètres et anneaux radiaux sans jamais toucher aux cartes déjà posées
 */
function updateTimersOnly() {
  if (!state) return;
  for (const p of state.players) {
    const sub = state.roundSubmissions[p.id];
    const sec = p.timer ?? TURN_SECONDS;
    const tv = getTimerVisual(sec);

    if (p.id === state.playerId) {
      myPortraitRingEl.style.setProperty('--timer-deg', `${sub ? 360 : tv.deg}deg`);
      myPortraitRingEl.style.setProperty('--timer-color', sub ? '#10b981' : tv.color);
      myTimerBadgeEl.className = `timer-pill ${sub ? '' : tv.cls}`;
      myTimerBadgeEl.textContent = sub ? (sub.isCheck ? '✋ Check' : '✓ Joué') : `⏱ ${sec}s`;
      btnCheck.disabled = state.phase !== 'playing' || Boolean(sub);
    } else {
      const ringEl = document.querySelector(`[data-ring-for="${p.id}"]`);
      const badgeEl = document.querySelector(`[data-timer-for="${p.id}"]`);
      if (ringEl) {
        ringEl.style.setProperty('--timer-deg', `${sub ? 360 : tv.deg}deg`);
        ringEl.style.setProperty('--timer-color', sub ? '#10b981' : tv.color);
      }
      if (badgeEl) {
        badgeEl.className = `timer-pill ${sub ? '' : tv.cls}`;
        badgeEl.textContent = sub ? (sub.isCheck ? '✋ Check' : '✓ Joué') : `⏱ ${sec}s`;
      }
    }
  }
}

function getChoiceCost(ch) {
  return ch.cost > 0 ? ch.cost + state.difficulty.extraCost : 0;
}

function createCardElement(ch, idx) {
  const optionLetters = ['Option A', 'Option B', 'Option C'];
  const cost = getChoiceCost(ch);
  const disabled = cost > state.budget;
  const tagLabel = state.difficulty.showTags ? ch.tag : optionLetters[idx];
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'strategy-card';
  btn.dataset.idx = String(idx);
  btn.disabled = disabled || state.phase !== 'playing';
  btn.innerHTML = `
    <div>
      <div class="sc-top">
        <span class="sc-tag">${tagLabel}</span>
        <span class="sc-cost">${cost > 0 ? `${cost} M€` : '0 M€'}</span>
      </div>
      <div class="sc-emblem">${ch.icon}</div>
      <div class="sc-title">${ch.title}</div>
      <p class="sc-explain">${formatWithTooltips(ch.explain)}</p>
    </div>
    <div class="sc-foot">${disabled ? 'Budget insuffisant' : '🃏 Poser sur le tapis'}</div>
  `;
  btn.addEventListener('click', () => playMyCard(idx));
  return btn;
}

function togglePauseTimer() {
  if (!state || (state.phase !== 'playing' && state.phase !== 'dealing')) return;
  state.timerPaused = !state.timerPaused;
  btnPauseTimer.textContent = state.timerPaused ? '▶ Reprendre' : '⏸ Pause';
  btnPauseTimer.classList.toggle('btn-paused', state.timerPaused);
  if (state.timerPaused) {
    masterSpeech.textContent = '⏸ Chronomètre en pause — profitez-en pour débattre entre étudiants !';
  } else {
    masterSpeech.textContent = `▶ Le chronomètre reprend ! À vous de jouer !`;
  }
}

function startRound() {
  for (const t of botTimers) clearTimeout(t);
  botTimers = [];
  for (const t of dealTimers) clearTimeout(t);
  dealTimers = [];
  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = null;

  if (state.roundIndex >= state.rounds.length) {
    renderFinal();
    return;
  }

  for (const p of state.players) {
    p.timer = TURN_SECONDS;
    p.dealtCards = 0;
  }

  const r = state.rounds[state.roundIndex];
  markQuestionSeen(r.id);
  const p = PACKS.find((x) => x.id === r.pack);

  state.phase = 'dealing';
  state.timerPaused = false;
  btnPauseTimer.textContent = '⏸ Pause';
  btnPauseTimer.classList.remove('btn-paused');
  state.myChoiceIdx = null;
  state.myDealtCount = 0;
  state.roundSubmissions = {};

  situationBox.classList.remove('hidden');
  lobbyBox.classList.add('hidden');
  choicesGrid.classList.remove('hidden');
  choicesGrid.innerHTML = ''; // Main VIDE au départ avant la distribution 1 par 1 !
  debriefBar.classList.add('hidden');
  finalCard.classList.add('hidden');

  masterSpeech.textContent = `Tour ${state.roundIndex + 1} : je distribue vos cartes une par une…`;

  turnPackPill.textContent = p ? `${p.icon} ${p.name}` : 'Mission';
  turnTitle.textContent = r.title;
  turnContext.innerHTML = `<strong>🏢 Contexte Thales :</strong> ${r.context}`;
  turnQuestion.innerHTML = formatWithTooltips(`${state.difficulty.prefix}${r.question}`);

  renderSeatsAndDrops();
  renderLeaderboardAndHUD();

  // Distribution progressive 1 par 1 depuis Jean Potage (3 passes de distribution avec son de carte)
  const activeSeatEls = seatOrder.map((k) => seatEls[k]).filter((el) => el && !el.classList.contains('hidden'));
  r.choices.forEach((ch, cardIdx) => {
    const tDeal = setTimeout(() => {
      if (!state || state.phase !== 'dealing') return;
      sound.playCardDeal();
      activeSeatEls.forEach((sEl, sIdx) => flyCardFromDealer(sEl, (sIdx - 2) * 6));
      flyCardFromDealer(choicesGrid, (cardIdx - 1) * 5);

      for (const pl of state.players) {
        if (pl.id !== state.playerId) pl.dealtCards = cardIdx + 1;
      }
      state.myDealtCount = cardIdx + 1;
      choicesGrid.appendChild(createCardElement(ch, cardIdx));
      renderSeatsAndDrops();
    }, 280 + cardIdx * 420);
    dealTimers.push(tDeal);
  });

  // Fonction qui démarre réellement le chrono 30s et la partie APRÈS lecture audio de Jean Potage
  let playStarted = false;
  const beginPlayPhase = () => {
    if (playStarted || !state || (state.phase !== 'reading' && state.phase !== 'dealing')) return;
    playStarted = true;
    state.phase = 'playing';
    state.hurrySpoken = false;
    masterSpeech.textContent = `Top chrono (${TURN_SECONDS}s) ! À vous de poser votre carte !`;

    choicesGrid.querySelectorAll('.strategy-card').forEach((btn, i) => {
      const cost = getChoiceCost(r.choices[i]);
      btn.disabled = cost > state.budget;
    });
    updateTimersOnly();

    countdownTimer = setInterval(() => {
      if (!state || state.phase !== 'playing' || state.timerPaused) return;
      let changed = false;
      for (const pl of state.players) {
        if (!state.roundSubmissions[pl.id] && pl.timer > 0) {
          pl.timer -= 1;
          changed = true;

          if (pl.id === state.playerId) {
            // Relance orale de Jean Potage quand il reste 10s (env. 75% des tours pour rester naturel)
            if (pl.timer === 10 && !state.hurrySpoken && Math.random() < 0.8) {
              state.hurrySpoken = true;
              const hurryLine = sound.speakHurryUp();
              masterSpeech.textContent = `⏱️ ${hurryLine}`;
            }
            if (pl.timer <= 5 && pl.timer > 0) {
              sound.playTimerTick();
            }
            if (pl.timer === 0) {
              checkMyTurn(true);
              return;
            }
          }
        }
      }
      if (changed) updateTimersOnly();
    }, 1000);

    if (state.tableType === 'virtual') {
      const bots = state.players.filter((pl) => pl.id !== state.playerId);
      bots.forEach((bot, i) => {
        const delay = 1400 + i * 1100;
        const tBot = setTimeout(() => {
          const tryBotPlay = () => {
            if (!state || state.phase !== 'playing') return;
            if (state.timerPaused) {
              botTimers.push(setTimeout(tryBotPlay, 600));
              return;
            }
            const pickIdx = (state.roundIndex + i + (i === 0 ? 0 : 1)) % r.choices.length;
            const botChoice = r.choices[pickIdx];
            state.roundSubmissions[bot.id] = {
              choiceIdx: pickIdx,
              choiceTitle: botChoice.title,
              tag: botChoice.tag,
              quality: botChoice.quality
            };
            sound.playCardPlace();
            if (state.myChoiceIdx === null) {
              masterSpeech.textContent = `${bot.name} a posé sa carte à l’envers sur le tapis ! À toi ${state.playerName} !`;
            }
            renderSeatsAndDrops();
            checkAllPlayed();
          };
          tryBotPlay();
        }, delay);
        botTimers.push(tBot);
      });
    }
  };
  state.onFinishReading = beginPlayPhase;

  // Une fois les 3 cartes distribuées : Jean Potage lit la question en audio, PUIS lance le chrono !
  const tStartRead = setTimeout(() => {
    if (!state || state.phase !== 'dealing') return;
    state.phase = 'reading';
    if (sound.voiceMuted) {
      beginPlayPhase();
      return;
    }
    masterSpeech.textContent = `🗣️ Jean Potage lit la question… (le chrono démarre juste après)`;
    const spokenText = `${r.title}. ${state.difficulty.prefix}${r.question}`;
    sound.speak(spokenText, beginPlayPhase, `q-${r.id}`);
  }, 1580);
  dealTimers.push(tStartRead);
}

async function playMyCard(idx) {
  if (state.phase !== 'playing' || state.myChoiceIdx !== null) return;
  const r = state.rounds[state.roundIndex];
  markQuestionSeen(r.id);
  const ch = r.choices[idx];
  const cost = getChoiceCost(ch);
  if (!ch || cost > state.budget) return;

  state.myChoiceIdx = idx;
  sound.playCardPlace();
  state.roundSubmissions[state.playerId] = {
    choiceIdx: idx,
    choiceTitle: ch.title,
    tag: ch.tag,
    quality: ch.quality
  };

  choicesGrid.querySelectorAll('.strategy-card').forEach((btn, i) => {
    btn.disabled = true;
    if (i === idx) btn.classList.add('removed');
  });

  renderSeatsAndDrops();

  if (state.tableType === 'room') {
    try {
      const res = await fetch('/api/room/play', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomCode: state.roomCode,
          playerId: state.playerId,
          roundIndex: state.roundIndex,
          choiceIdx: idx,
          choiceTitle: ch.title,
          tag: ch.tag,
          score: state.players.find((p) => p.id === state.playerId)?.points || 0
        })
      });
      const data = await res.json();
      if (data.ok && data.room.allPlayed) {
        revealRound();
        return;
      }
    } catch {
      // fallback
    }
  }

  checkAllPlayed();
}

function checkAllPlayed() {
  if (!state || state.phase !== 'playing') return;
  const allPlayed = state.players.every((p) => Boolean(state.roundSubmissions[p.id]));
  if (allPlayed) {
    const t = setTimeout(() => revealRound(), 350);
    botTimers.push(t);
  } else if (state.myChoiceIdx !== null) {
    masterSpeech.textContent = `Ta carte est sur le tapis ${state.playerName} ! Attendons les autres joueurs…`;
  }
}

async function checkMyTurn(isTimeout = false) {
  if (state.phase !== 'playing' || state.myChoiceIdx !== null) return;
  sound.playCheck();
  state.myChoiceIdx = -1; // -1 signifie Check (Passer)
  state.roundSubmissions[state.playerId] = {
    choiceIdx: -1,
    choiceTitle: '✋ Check (Passé)',
    tag: 'Check',
    quality: 'check',
    isCheck: true
  };

  choicesGrid.querySelectorAll('.strategy-card').forEach((btn) => {
    btn.disabled = true;
  });

  if (isTimeout) {
    masterSpeech.textContent = `⏱️ Temps écoulé pour ${state.playerName} ! Check automatique — la montre Thales n’attend personne !`;
  }

  renderSeatsAndDrops();
  checkAllPlayed();
}

function revealRound() {
  if (!state || state.phase !== 'playing') return;
  state.phase = 'revealed';
  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = null;

  const r = state.rounds[state.roundIndex];
  markQuestionSeen(r.id);
  const isMyCheck = state.myChoiceIdx === -1;
  const myChoice = isMyCheck ? null : r.choices[state.myChoiceIdx];
  const myCost = myChoice ? getChoiceCost(myChoice) : 0;

  for (const p of state.players) {
    const sub = state.roundSubmissions[p.id];
    if (!sub) continue;
    if (sub.isCheck) {
      sub.gainedPts = 0;
      continue;
    }
    const ch = r.choices[sub.choiceIdx] || r.choices[0];
    const gained = pointsForQuality(ch.quality);
    sub.gainedPts = gained;
    p.points = (p.points || 0) + gained;
  }

  const myPts = state.roundSubmissions[state.playerId]?.gainedPts || 0;
  const motivation = nextMotivation(isMyCheck ? 'check' : myChoice.quality, state.playerName);
  masterSpeech.textContent = motivation.text;
  sound.playReveal(isMyCheck ? 'medium' : myChoice.quality);
  sound.speak(motivation.text, null, motivation.clipId);

  if (myChoice) {
    state.budget = Math.max(0, state.budget - myCost);
    state.maturity = clamp(state.maturity + myChoice.effects.maturity, 10, 99);
    state.netValue = Number(clamp(state.netValue + myChoice.effects.netValue, -1.5, 5.5).toFixed(2));
    state.resilience = clamp(state.resilience + myChoice.effects.resilience, 10, 100);
    state.srm = clamp(state.srm + myChoice.effects.srm, 10, 100);

    state.history.push({
      turn: state.roundIndex + 1,
      situation: r.title,
      title: myChoice.title,
      cost: myCost,
      quality: myChoice.quality,
      gainedPts: myPts,
      recommendation: myChoice.recommendation
    });
  } else {
    state.history.push({
      turn: state.roundIndex + 1,
      situation: r.title,
      title: '✋ Check (Passé)',
      cost: 0,
      quality: 'medium',
      gainedPts: 0,
      recommendation: 'Tu as choisi de "Check" : pense à oser une carte stratégique quand tu as le budget pour faire progresser PIMM©.'
    });
  }

  debriefBar.classList.remove('hidden');
  debriefText.innerHTML = isMyCheck
    ? 'Vous avez choisi de <strong>Check (ne pas répondre)</strong> : aucun budget dépensé, aucun impact sur les jauges.'
    : formatWithTooltips(myChoice.debrief);

  const deltas = isMyCheck
    ? [{ label: 'Check', val: 0, s: ' jeton' }]
    : [
        { label: '🪙 Jetons', val: myPts, s: ' jetons' },
        { label: 'PIMM', val: myChoice.effects.maturity, s: '%' },
        { label: 'IRMM', val: myChoice.effects.resilience, s: '' },
        { label: 'SRM', val: myChoice.effects.srm, s: '' }
      ];
  debriefDeltas.innerHTML = deltas
    .filter((d) => isMyCheck || d.val !== 0)
    .map(
      (d) =>
        `<span class="delta-chip ${d.val >= 0 ? 'delta-pos' : 'delta-neg'}">${d.label} ${d.val > 0 ? '+' : ''}${String(d.val).replace('.', ',')}${d.s}</span>`
    )
    .join('');

  btnNextTurn.textContent =
    state.roundIndex === state.rounds.length - 1 ? 'Bilan final →' : 'Tour suivant →';

  renderSeatsAndDrops();
  renderLeaderboardAndHUD();
}

function renderFinal() {
  state.phase = 'final';
  situationBox.classList.add('hidden');
  debriefBar.classList.add('hidden');
  choicesGrid.classList.add('hidden');
  finalCard.classList.remove('hidden');

  const leader = getLeader();
  const me = state.players.find((p) => p.id === state.playerId);
  const myPts = me ? me.points : 0;
  const ratio = myPts / Math.max(1, state.rounds.length * 15);

  let title = '⚠️ Profil "Cost Killer Forever"';
  if (ratio >= 0.78) title = '🏆 Direction des Ressources Fournisseurs (DRF)';
  else if (ratio >= 0.50) title = '⚖️ Profil "Tambourine Man"';

  masterSpeech.textContent = `Fin de partie ! Leader : ${leader.name} (${leader.points} pts). Consulte tes recommandations !`;
  finalProfileTitle.textContent = title;
  finalProfileDesc.textContent = `${state.playerName} : 🪙 ${myPts} jetons · PIMM© ${state.maturity} % · IRMM ${state.resilience}/100 · SRM ${state.srm}/100`;

  const goods = state.history.filter((h) => h.quality === 'good');
  const improves = state.history.filter((h) => h.quality !== 'good');

  recoGoodList.innerHTML =
    goods.length > 0
      ? goods.map((g) => `<li><strong>${g.situation} :</strong> ${g.recommendation}</li>`).join('')
      : `<li>Survole les notions bleues avant de jouer pour viser +15 pts !</li>`;

  recoImproveList.innerHTML =
    improves.length > 0
      ? improves.map((im) => `<li><strong>${im.situation} :</strong> ${im.recommendation}</li>`).join('')
      : `<li>Sans faute ! Tente maintenant le Full Pack en Difficulté 🔴 Difficile !</li>`;
}

btnStartGame.addEventListener('click', startGame);
btnCheck.addEventListener('click', () => checkMyTurn(false));
btnPauseTimer.addEventListener('click', togglePauseTimer);

btnMuteSfx.addEventListener('click', () => {
  const next = !sound.sfxMuted;
  sound.setSfxMuted(next);
  btnMuteSfx.textContent = next ? '🔇 Effets' : '🔊 Effets';
  btnMuteSfx.classList.toggle('btn-muted', next);
});

btnMuteVoice.addEventListener('click', () => {
  const next = !sound.voiceMuted;
  sound.setVoiceMuted(next);
  btnMuteVoice.textContent = next ? '🔇 Voix JP' : '🗣️ Voix JP';
  btnMuteVoice.classList.toggle('btn-muted', next);
  // Si on coupe la voix pendant que Jean Potage lit la question, le chrono démarre aussitôt !
  if (next && state && state.phase === 'reading' && state.onFinishReading) {
    state.onFinishReading();
  }
});
hudRoomBadge.addEventListener('click', () => state && copyInviteLink(state.roomCode, hudRoomBadge, state.roomName));
btnCopyInvite.addEventListener('click', () => state && copyInviteLink(state.roomCode, btnCopyInvite, state.roomName));
btnForceStart.addEventListener('click', async () => {
  if (!state || state.tableType !== 'room') return;
  try {
    await fetch('/api/room/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomCode: state.roomCode })
    });
  } catch {
    // ignore
  }
  lobbyBox.classList.add('hidden');
  startRound();
});

// Pré-remplit Nom + Code de salle si ouvert via un lien/QR Code d'invitation (?room=4829&name=Amphi)
const params = new URLSearchParams(location.search);
const urlRoom = params.get('room');
const urlName = params.get('name');
if (urlRoom) {
  roomCodeInput.value = urlRoom.trim().toUpperCase().slice(0, 16);
  if (urlName) roomNameInput.value = urlName.trim().slice(0, 28);
  roomAction = 'join';
  btnTableRoom.click();
} else {
  roomCodeInput.value = generateRoomCode();
}
btnNextTurn.addEventListener('click', async () => {
  if (state.tableType === 'room') {
    try {
      await fetch('/api/room/next', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomCode: state.roomCode, playerId: state.playerId, roundIndex: state.roundIndex })
      });
    } catch {
      // ignore
    }
  }
  state.roundIndex += 1;
  startRound();
});

const backToMenu = () => {
  clearTimers();
  playScreen.classList.add('hidden');
  setupScreen.classList.remove('hidden');
};
btnMenu.addEventListener('click', backToMenu);
btnPlayAgain.addEventListener('click', backToMenu);

renderPacksPicker();
