const GAME_SLUG = 'lucha-libre';
const KEY_PREFIX = 'lucha-libre:';

const player = {
  id: `local-${Math.random().toString(36).slice(2, 9)}`,
  name: 'Luchador',
  guest: true,
  outfit: null,
  creator: import.meta.env.DEV,
};

const joinListeners = new Set();
const leaveListeners = new Set();
const chatLog = [];
const roomPlayers = new Map();
let localState = {};

function sdk() {
  return (typeof window !== 'undefined' && window.Legion && window.Legion.SDK) || null;
}

function storageKey(key) {
  return KEY_PREFIX + key;
}

function pickMethod(api, names) {
  for (const name of names) {
    if (typeof api?.[name] === 'function') return api[name].bind(api);
  }
  return null;
}

function syncRoomPlayers(S) {
  try {
    S?.game?.setRoomPlayers?.(Array.from(roomPlayers.values()));
  } catch {}
}

export async function init() {
  const S = sdk();
  if (S) {
    try {
      await S.init?.({ gameSlug: GAME_SLUG });
    } catch {}
    try {
      await S.game?.loadingStart?.();
    } catch {}
    let user = null;
    try {
      user = await S.auth?.getUser?.();
    } catch {}
    if (!user) {
      try {
        user = await S.auth?.getGuest?.();
      } catch {}
    }
    if (user && typeof user === 'object') {
      player.id = user.id ?? user.playerId ?? player.id;
      player.name = user.name ?? user.displayName ?? user.username ?? player.name;
      player.guest = Boolean(user.guest ?? user.isGuest ?? false);
      player.creator = Boolean(user.isCreator ?? user.creator ?? user.role === 'creator');
    }
    try {
      const outfitKey = await S.avatar?.getOutfitKey?.();
      if (outfitKey) {
        player.outfit = outfitKey;
        await S.character?.dress?.(outfitKey);
      }
    } catch {}
    try {
      const loader = pickMethod(S.api, ['loadData', 'getData', 'load', 'get']);
      const cloud = loader ? await loader('profile') : null;
      if (cloud && typeof cloud === 'object' && localStorage.getItem(storageKey('profile')) === null) {
        localStorage.setItem(storageKey('profile'), JSON.stringify(cloud));
      }
    } catch {}
    try {
      S.chat?.onMessage?.((message) => {
        chatLog.push({ ...(typeof message === 'object' ? message : { text: String(message) }), at: Date.now() });
      });
      S.chat?.attachBubble?.(player.id);
    } catch {}
    roomPlayers.set(player.id, { id: player.id, name: player.name });
    syncRoomPlayers(S);
    try {
      await S.game?.loadingEnd?.();
      S.game?.gameplayStart?.();
    } catch {}
    for (const listener of joinListeners) listener();
    return player;
  }
  for (const listener of joinListeners) listener();
  return player;
}

export function getPlayer() {
  return player;
}

export function onPlayerJoin(callback) {
  joinListeners.add(callback);
  return () => joinListeners.delete(callback);
}

export function onPlayerLeave(callback) {
  leaveListeners.add(callback);
  return () => leaveListeners.delete(callback);
}

export function sendPlayerState(state) {
  if (state && typeof state === 'object' && state.id) {
    const existing = roomPlayers.get(state.id) || {};
    roomPlayers.set(state.id, { ...existing, ...state });
  }
  localState = { ...localState, ...state };
  syncRoomPlayers(sdk());
  return localState;
}

export function saveData(key, value) {
  localStorage.setItem(storageKey(key), JSON.stringify(value));
  const saver = pickMethod(sdk()?.api, ['saveData', 'setData', 'save', 'put']);
  if (saver) {
    try {
      Promise.resolve(saver(key, value)).catch(() => {});
    } catch {}
  }
}

export function loadData(key, fallback = null) {
  const stored = localStorage.getItem(storageKey(key));
  return stored === null ? fallback : JSON.parse(stored);
}

export function isCreator() {
  return player.creator || import.meta.env.DEV;
}

if (typeof window !== 'undefined') {
  window.Boxity = { init, getPlayer, onPlayerJoin, onPlayerLeave, sendPlayerState, saveData, loadData, isCreator };
}
