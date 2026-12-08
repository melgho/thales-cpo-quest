const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

const PORT = process.env.PORT || 4177;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Cache mémoire MP3 pour la voix neurale française de Jean Potage (fr-FR-HenriNeural)
const ttsCache = new Map();
const MAX_TTS_CACHE = 120;

async function synthesizeFrenchNeuralMp3(text) {
  const clean = String(text || '').trim().slice(0, 500);
  if (!clean) return Buffer.alloc(0);
  if (ttsCache.has(clean)) return ttsCache.get(clean);

  const tts = new MsEdgeTTS();
  await tts.setMetadata('fr-FR-HenriNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(clean);
  const chunks = [];
  for await (const chunk of audioStream) {
    chunks.push(chunk);
  }
  const buf = Buffer.concat(chunks);
  if (ttsCache.size >= MAX_TTS_CACHE) {
    const firstKey = ttsCache.keys().next().value;
    ttsCache.delete(firstKey);
  }
  ttsCache.set(clean, buf);
  return buf;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8'
};

// Récupère les adresses IPv4 locales du PC pour permettre aux autres joueurs sur le même Wi-Fi/LAN de se connecter
function getLanUrls() {
  const ifaces = os.networkInterfaces();
  const urls = [];
  for (const entries of Object.values(ifaces)) {
    for (const info of entries || []) {
      if (info.family === 'IPv4' && !info.internal) {
        urls.push(`http://${info.address}:${PORT}/game.html`);
      }
    }
  }
  return urls;
}

const rooms = new Map();

function readJsonBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache'
  });
  res.end(JSON.stringify(data));
}

function getOrCreateRoom(roomCode, config = {}) {
  const code = String(roomCode || '4829').trim().toUpperCase().slice(0, 16) || '4829';
  if (!rooms.has(code)) {
    rooms.set(code, {
      code,
      roomName: String(config.roomName || `Salle ${code}`).trim().slice(0, 32) || `Salle ${code}`,
      packId: config.packId || 'risques',
      difficulty: config.difficulty || 'easy',
      length: Number(config.length) || 3,
      maxPlayers: Number(config.maxPlayers) || 4,
      started: false,
      roundIndex: 0,
      players: {},
      submissions: {},
      readyNext: {}
    });
  } else if (config.roomName && config.isCreator) {
    rooms.get(code).roomName = String(config.roomName).trim().slice(0, 32);
  }
  return rooms.get(code);
}

function pruneInactivePlayers(room) {
  const now = Date.now();
  for (const [pid, p] of Object.entries(room.players)) {
    if (now - p.lastSeen > 60000) {
      delete room.players[pid];
    }
  }
}

function serializeRoom(room) {
  const playersList = Object.values(room.players);
  const roundKey = String(room.roundIndex);
  const subs = room.submissions[roundKey] || {};
  const ready = room.readyNext[roundKey] || {};
  const allPlayed = playersList.length > 0 && playersList.every((p) => Boolean(subs[p.id]));
  const remainingSeats = Math.max(0, room.maxPlayers - playersList.length);
  return {
    code: room.code,
    roomName: room.roomName,
    packId: room.packId,
    difficulty: room.difficulty,
    length: room.length,
    maxPlayers: room.maxPlayers,
    remainingSeats,
    started: room.started,
    roundIndex: room.roundIndex,
    players: playersList,
    submissions: subs,
    readyNext: ready,
    allPlayed
  };
}

async function handleApi(req, res, urlPath) {
  if (req.method === 'GET' && urlPath === '/api/tts') {
    try {
      const parsed = new URL(req.url, `http://127.0.0.1:${PORT}`);
      const text = parsed.searchParams.get('text') || '';
      const mp3 = await synthesizeFrenchNeuralMp3(text);
      res.writeHead(200, {
        'Content-Type': 'audio/mpeg',
        'Content-Length': mp3.length,
        'Cache-Control': 'public, max-age=86400'
      });
      res.end(mp3);
    } catch (err) {
      sendJson(res, 500, { ok: false, error: 'TTS indisponible' });
    }
    return;
  }

  if (req.method === 'GET' && urlPath === '/api/network-info') {
    return sendJson(res, 200, {
      ok: true,
      port: PORT,
      lanUrls: getLanUrls()
    });
  }

  if (req.method === 'POST' && urlPath === '/api/room/join') {
    const body = await readJsonBody(req);
    const room = getOrCreateRoom(body.roomCode, body);
    pruneInactivePlayers(room);
    const playerId = body.playerId || `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    room.players[playerId] = {
      id: playerId,
      name: String(body.playerName || 'Étudiant').trim().slice(0, 28),
      score: 0,
      lastSeen: Date.now()
    };
    if (Object.keys(room.players).length >= room.maxPlayers) {
      room.started = true;
    }
    return sendJson(res, 200, { ok: true, playerId, room: serializeRoom(room) });
  }

  if (req.method === 'POST' && urlPath === '/api/room/start') {
    const body = await readJsonBody(req);
    const room = getOrCreateRoom(body.roomCode);
    room.started = true;
    return sendJson(res, 200, { ok: true, room: serializeRoom(room) });
  }

  if (req.method === 'POST' && urlPath === '/api/room/play') {
    const body = await readJsonBody(req);
    const room = getOrCreateRoom(body.roomCode);
    const roundKey = String(body.roundIndex ?? room.roundIndex);
    if (!room.submissions[roundKey]) room.submissions[roundKey] = {};
    room.submissions[roundKey][body.playerId] = {
      choiceIdx: body.choiceIdx,
      choiceTitle: body.choiceTitle,
      tag: body.tag,
      quality: body.quality,
      isCheck: Boolean(body.isCheck)
    };
    if (room.players[body.playerId]) {
      room.players[body.playerId].score = body.score ?? room.players[body.playerId].score;
      room.players[body.playerId].lastSeen = Date.now();
    }
    return sendJson(res, 200, { ok: true, room: serializeRoom(room) });
  }

  if (req.method === 'POST' && urlPath === '/api/room/next') {
    const body = await readJsonBody(req);
    const room = getOrCreateRoom(body.roomCode);
    const roundKey = String(body.roundIndex ?? room.roundIndex);
    if (!room.readyNext[roundKey]) room.readyNext[roundKey] = {};
    room.readyNext[roundKey][body.playerId] = true;
    if (room.players[body.playerId]) room.players[body.playerId].lastSeen = Date.now();

    const playerIds = Object.keys(room.players);
    const allReady = playerIds.length > 0 && playerIds.every((id) => room.readyNext[roundKey][id]);
    if (allReady && Number(roundKey) === room.roundIndex) {
      room.roundIndex += 1;
    }
    return sendJson(res, 200, { ok: true, room: serializeRoom(room) });
  }

  if (req.method === 'GET' && urlPath.startsWith('/api/room/state')) {
    const parsed = new URL(req.url, `http://127.0.0.1:${PORT}`);
    const code = parsed.searchParams.get('code') || 'THALES-01';
    const playerId = parsed.searchParams.get('playerId');
    const room = getOrCreateRoom(code);
    if (playerId && room.players[playerId]) {
      room.players[playerId].lastSeen = Date.now();
    }
    pruneInactivePlayers(room);
    return sendJson(res, 200, { ok: true, room: serializeRoom(room) });
  }

  sendJson(res, 404, { ok: false, error: 'Route API introuvable' });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath.startsWith('/api/')) {
    handleApi(req, res, urlPath);
    return;
  }

  let safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  if (safePath === '/' || safePath === '\\') {
    safePath = 'game.html';
  }

  const filePath = path.join(PUBLIC_DIR, safePath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Accès interdit');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Ressource introuvable');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(data);
  });
});

// Écoute sur 0.0.0.0 pour permettre à d'autres étudiants sur le même réseau local (Wi-Fi/LAN) de rejoindre la partie !
server.listen(PORT, '0.0.0.0', () => {
  const lanUrls = getLanUrls();
  console.log(`\n=============================================================`);
  console.log(`  THALES PROCUREMENT LAB & CPO QUEST — Réseau Local Actif`);
  console.log(`  Local : http://localhost:${PORT}/game.html`);
  for (const u of lanUrls) {
    console.log(`  Réseau : ${u}`);
  }
  console.log(`=============================================================\n`);
});
