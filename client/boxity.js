const GAME_SLUG = 'lucha-libre';
const KEY_PREFIX = 'lucha-libre:';

const player = {
  id: `local-${Math.random().toString(36).slice(2, 9)}`,
  name: 'Luchador',
  guest: true,
  outfit: null,
  skinColor: 0xe7b899,
  shirtColor: 0x315d9c,
  creator: import.meta.env.DEV,
};

const joinListeners = new Set();
const leaveListeners = new Set();
const chatLog = [];
const roomPlayers = new Map();
let localState = {};
let sdkInited = false;
let platformEnv = null;
let menuListener = null;
let settingsListener = null;
const resetListeners = new Set();
const emoteListeners = new Set();

function sdk() {
  return (typeof window !== 'undefined' && window.Legion && window.Legion.SDK) || null;
}

function sdkScriptExpected() {
  try {
    if (typeof document === 'undefined') return false;
    if (document.querySelector('script[src*="bloxity"], script[src*="legion"]')) return true;
    return Object.prototype.hasOwnProperty.call(window, 'Legion');
  } catch {
    return false;
  }
}

function waitForSdk(timeoutMs = 4000) {
  const existing = sdk();
  if (existing || !sdkScriptExpected()) return Promise.resolve(existing);
  return new Promise((resolve) => {
    const startedAt = Date.now();
    const timer = setInterval(() => {
      const S = sdk();
      if (S || Date.now() - startedAt >= timeoutMs) {
        clearInterval(timer);
        resolve(S);
      }
    }, 100);
  });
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

function normalizeColor(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const hex = value.trim().replace('#', '');
    if (/^[0-9a-f]{6}$/i.test(hex)) return Number.parseInt(hex, 16);
    if (/^[0-9a-f]{3}$/i.test(hex)) return Number.parseInt(hex.split('').map((c) => c + c).join(''), 16);
  }
  return null;
}

function extractAppearance(source) {
  if (!source || typeof source !== 'object') return null;
  const avatar = source.avatar && typeof source.avatar === 'object' ? source.avatar : source;
  const armScale = Number(avatar.armScale ?? avatar.armSize ?? avatar.avatarScale ?? avatar.scale);
  return {
    skinColor: normalizeColor(avatar.skinColor ?? avatar.skin ?? avatar.skinTone ?? avatar.bodyColor),
    shirtColor: normalizeColor(avatar.shirtColor ?? avatar.shirt ?? avatar.sleeveColor ?? avatar.torsoColor ?? avatar.topColor),
    sleeveColor: normalizeColor(avatar.sleeveColor ?? avatar.sleeve),
    gloveColor: normalizeColor(avatar.gloveColor ?? avatar.gloves ?? avatar.glove),
    pantsColor: normalizeColor(avatar.pantsColor ?? avatar.pants ?? avatar.legColor ?? avatar.legsColor),
    armScale: Number.isFinite(armScale) && armScale > 0 ? Math.min(1.3, Math.max(0.8, armScale)) : null,
  };
}

function upsertRoomPlayer(remote) {
  if (!remote || typeof remote !== 'object' || !remote.id) return null;
  const appearance = extractAppearance(remote) ?? {};
  const entry = {
    id: remote.id,
    name: remote.name ?? remote.displayName ?? remote.username ?? 'Luchador',
    outfit: remote.outfit ?? remote.outfitKey ?? null,
    skinColor: appearance.skinColor,
    shirtColor: appearance.shirtColor,
  };
  if (appearance.sleeveColor != null) entry.sleeveColor = appearance.sleeveColor;
  if (appearance.gloveColor != null) entry.gloveColor = appearance.gloveColor;
  if (appearance.pantsColor != null) entry.pantsColor = appearance.pantsColor;
  if (appearance.armScale != null) entry.armScale = appearance.armScale;
  roomPlayers.set(remote.id, { ...(roomPlayers.get(remote.id) || {}), ...entry });
  return entry;
}

function syncRoomPlayers(S) {
  try {
    S?.game?.setRoomPlayers?.(Array.from(roomPlayers.values()));
  } catch {}
}

function dispatchJoin(remote) {
  for (const listener of joinListeners) {
    try {
      listener(remote);
    } catch (err) {
      console.warn('[Boxity] onPlayerJoin listener', err);
    }
  }
}

function slugFromPlatform() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('gameSlug') ?? params.get('game') ?? params.get('slug') ?? params.get('gameId');
    if (fromQuery) return fromQuery;
    const match = window.location.pathname.match(/games\/([\w-]+)/);
    if (match) return match[1];
  } catch {}
  return GAME_SLUG;
}

export async function init() {
  const S = await waitForSdk();
  if (S) {
    if (!sdkInited) {
      try {
        const slug = slugFromPlatform();
        await S.init?.({ gameId: slug, gameSlug: slug });
        sdkInited = true;
      } catch {}
    }
    try {
      platformEnv = S.environment ?? S.env ?? (typeof S.getEnv === 'function' ? await S.getEnv() : null) ?? null;
      const portal = S.portal ?? {};
      const inIframe = typeof portal.isInIframe === 'function'
        ? portal.isInIframe()
        : (typeof window !== 'undefined' && window.self !== window.top);
      const embedded = typeof portal.isEmbeddedInLegion === 'function'
        ? portal.isEmbeddedInLegion()
        : Boolean(inIframe);
      platformEnv = { ...(platformEnv ?? {}), inIframe: Boolean(inIframe), embeddedInLegion: Boolean(embedded) };
    } catch {
      platformEnv = S.env ?? null;
    }
    try {
      await S.game?.loadingStart?.();
    } catch {}
    let user = null;
    const authApi = S.auth ?? S;
    for (const name of ['getUser', 'getCurrentUser', 'user', 'me']) {
      try {
        if (typeof authApi?.[name] === 'function') {
          user = await authApi[name]();
          if (user) break;
        } else if (authApi?.[name] && typeof authApi[name] === 'object') {
          user = authApi[name];
          break;
        }
      } catch {}
    }
    if (!user) {
      for (const name of ['getGuest', 'getGuestUser', 'guest']) {
        try {
          if (typeof authApi?.[name] === 'function') {
            user = await authApi[name]();
            if (user) break;
          }
        } catch {}
      }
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
    let outfitData = null;
    try {
      outfitData = await S.avatar?.getOutfit?.();
    } catch {}
    const appearance = { ...extractAppearance(user), ...extractAppearance(outfitData) };
    for (const key of ['skinColor', 'shirtColor', 'sleeveColor', 'gloveColor', 'pantsColor', 'armScale']) {
      if (appearance[key] !== null && appearance[key] !== undefined) player[key] = appearance[key];
    }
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
    try {
      player.env = platformEnv;
    } catch {}
    roomPlayers.set(player.id, {
      id: player.id,
      name: player.name,
      outfit: player.outfit,
      skinColor: player.skinColor,
      shirtColor: player.shirtColor,
    });
    syncRoomPlayers(S);
    const roomApi = S.game ?? S;
    const joinEvent = pickMethod(roomApi, ['onPlayerJoin', 'onPlayerJoined']);
    const leaveEvent = pickMethod(roomApi, ['onPlayerLeave', 'onPlayerLeft']);
    const playersEvent = pickMethod(roomApi, ['onPlayersChanged', 'onRoomPlayers', 'onRoomUpdate']);
    if (joinEvent) {
      try {
        joinEvent((remote) => {
          if (upsertRoomPlayer(remote)) {
            dispatchJoin(remote);
          }
          syncRoomPlayers(S);
        });
      } catch {}
    }
    if (leaveEvent) {
      try {
        leaveEvent((remote) => {
          const id = typeof remote === 'object' ? remote?.id : remote;
          if (id && roomPlayers.delete(id)) {
            for (const listener of leaveListeners) listener(remote);
          }
          syncRoomPlayers(S);
        });
      } catch {}
    }
    if (playersEvent) {
      try {
        playersEvent((list) => {
          if (!Array.isArray(list)) return;
          const seen = new Set([player.id]);
          for (const remote of list) {
            const isNew = !roomPlayers.has(remote?.id);
            if (upsertRoomPlayer(remote) && isNew && remote.id !== player.id) {
              dispatchJoin(remote);
            }
            seen.add(remote.id);
          }
          for (const id of [...roomPlayers.keys()]) {
            if (!seen.has(id) && roomPlayers.delete(id)) {
              for (const listener of leaveListeners) listener({ id });
            }
          }
          syncRoomPlayers(S);
        });
      } catch {}
    }
    try {
      await S.game?.loadingEnd?.();
      S.game?.gameplayStart?.();
    } catch {}
    dispatchJoin();
    return player;
  }
  dispatchJoin();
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
    roomPlayers.set(state.id, {
      ...existing,
      ...state,
      outfit: existing.outfit ?? player.outfit,
      skinColor: existing.skinColor ?? player.skinColor,
      shirtColor: existing.shirtColor ?? player.shirtColor,
    });
  }
  localState = { ...localState, ...state };
  syncRoomPlayers(sdk());
  return localState;
}

export function getRoomPlayers() {
  return Array.from(roomPlayers.values());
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

export function submitScore(kills = 0) {
  const submit = pickMethod(sdk()?.api, ['submitScore', 'sendScore', 'reportScore']);
  if (submit) {
    try {
      Promise.resolve(submit('kills', kills)).catch(() => {});
    } catch {}
  }
  try {
    const board = JSON.parse(localStorage.getItem(storageKey('leaderboard')) || '[]');
    board.push({ id: player.id, name: player.name, kills, at: Date.now() });
    board.sort((a, b) => b.kills - a.kills);
    localStorage.setItem(storageKey('leaderboard'), JSON.stringify(board.slice(0, 50)));
  } catch {}
  return kills;
}

export function reportDeath(context = {}) {
  const report = pickMethod(sdk()?.api, ['reportDeath', 'reportEvent']);
  if (report) {
    try {
      Promise.resolve(report('death', context)).catch(() => {});
    } catch {}
  }
  try {
    const deaths = JSON.parse(localStorage.getItem(storageKey('deaths')) || '[]');
    deaths.push({ at: Date.now(), id: player.id, ...context });
    localStorage.setItem(storageKey('deaths'), JSON.stringify(deaths.slice(-50)));
  } catch {}
  return true;
}

export function gameplayStart() {
  try {
    sdk()?.game?.gameplayStart?.();
  } catch {}
}

export function gameplayStop() {
  try {
    sdk()?.game?.gameplayStop?.();
  } catch {}
}

export function getPlatformEnv() {
  return platformEnv;
}

export function openMenu() {
  const S = sdk();
  const open = pickMethod(S?.game, ['openMenu']) ?? pickMethod(S?.ui, ['openMenu']) ?? pickMethod(S, ['openMenu']);
  if (open) {
    try {
      open();
      notifyMenu(true);
      return true;
    } catch {}
  }
  const portalShow = pickMethod(S?.portal, ['showMenu']);
  if (portalShow) {
    try {
      portalShow(true);
      notifyMenu(true);
      return true;
    } catch {}
  }
  return false;
}

export function reportEscape() {
  const S = sdk();
  const report = pickMethod(S?.portal, ['reportEscape', 'escape', 'onEscape']) ?? pickMethod(S, ['reportEscape']);
  if (report) {
    try {
      Promise.resolve(report()).catch(() => {});
    } catch {}
  }
  return true;
}

export function showMenu(open = true) {
  const S = sdk();
  const show = pickMethod(S?.portal, ['showMenu']) ?? pickMethod(S?.ui, ['showMenu']);
  if (show) {
    try {
      show(Boolean(open));
      notifyMenu(Boolean(open));
      return true;
    } catch {}
  }
  return openMenu();
}

export function getOutfit() {
  return player.outfit ?? null;
}

export function getAppearance() {
  return {
    skinColor: player.skinColor ?? null,
    shirtColor: player.shirtColor ?? null,
    sleeveColor: player.sleeveColor ?? null,
    gloveColor: player.gloveColor ?? null,
    pantsColor: player.pantsColor ?? null,
    armScale: player.armScale ?? null,
    outfit: player.outfit ?? null,
  };
}

function notifyMenu(open) {
  try {
    menuListener?.({ open });
  } catch {}
}

export function onMenu(callback) {
  menuListener = callback;
  const S = sdk();
  const uiApi = S?.ui ?? S;
  const toggle = pickMethod(uiApi, ['onMenuToggle', 'onMenuChange', 'onMenu']);
  if (toggle) {
    try {
      toggle((state) => callback?.(typeof state === 'object' ? state : { open: Boolean(state) }));
    } catch {}
  }
  const close = pickMethod(uiApi, ['onMenuClose']);
  if (close) {
    try {
      close(() => callback?.({ open: false }));
    } catch {}
  }
  return () => {
    menuListener = null;
  };
}

export function onReset(callback) {
  resetListeners.add(callback);
  const S = sdk();
  const characterApi = S?.character ?? S?.ui ?? S;
  const reset = pickMethod(characterApi, ['onReset', 'onCharacterReset', 'onResetCharacter']);
  if (reset) {
    try {
      reset(() => notifyReset());
    } catch {}
  }
  return () => resetListeners.delete(callback);
}

function notifyReset() {
  for (const listener of [...resetListeners]) {
    try {
      listener();
    } catch {}
  }
}

export function onEmote(callback) {
  emoteListeners.add(callback);
  const S = sdk();
  const emoteApi = S?.emotes ?? S?.character ?? S;
  const emote = pickMethod(emoteApi, ['onEmote', 'onEmoteTriggered', 'onEmoteSelect']);
  if (emote) {
    try {
      emote((data) => {
        for (const listener of [...emoteListeners]) {
          try {
            listener(data);
          } catch {}
        }
      });
    } catch {}
  }
  return () => emoteListeners.delete(callback);
}

export function dressOutfit(key) {
  const dress = pickMethod(sdk()?.character, ['dress']);
  if (dress && key) {
    try {
      Promise.resolve(dress(key)).catch(() => {});
    } catch {}
  }
  return key ?? player.outfit;
}

export async function createCharacter(outfitKey = null) {
  const S = sdk();
  const create = pickMethod(S?.character, ['create', 'createCharacter', 'spawn', 'instantiate']);
  if (!create) return null;
  const key = outfitKey ?? player.outfit;
  let model = null;
  try {
    model = await create(key ? { outfit: key, outfitKey: key } : {});
  } catch {
    try {
      model = await create();
    } catch {
      return null;
    }
  }
  if (model == null) return null;
  if (key) {
    const dressInstance = pickMethod(model, ['dress']);
    if (dressInstance) {
      try {
        await dressInstance(key);
      } catch {}
    }
    try {
      await Promise.resolve(S?.character?.dress?.(key));
    } catch {}
  }
  return model;
}

export function getSettings() {
  const settings = sdk()?.settings;
  if (!settings) return {};
  if (typeof settings.get === 'function') {
    try {
      return settings.get() ?? {};
    } catch {
      return {};
    }
  }
  return typeof settings === 'object' ? settings : {};
}

export function onSettings(callback) {
  settingsListener = callback;
  const S = sdk();
  const settingsApi = S?.settings ?? S;
  const change = pickMethod(settingsApi, ['onChange', 'onUpdate', 'onSettingsChange', 'subscribe']);
  if (change) {
    try {
      change((value) => callback?.(value ?? getSettings()));
    } catch {}
  }
  try {
    callback?.(getSettings());
  } catch {}
  return () => {
    settingsListener = null;
  };
}

export function reportStats(stats = {}) {
  const S = sdk();
  const statApi = S?.stats;
  for (const [name, value] of Object.entries(stats)) {
    if (value === undefined || value === null) continue;
    const setter = statApi ? pickMethod(statApi, ['report', 'send', 'increment', 'set', 'record', 'track']) : null;
    if (setter) {
      try {
        Promise.resolve(setter(name, value)).catch(() => {});
      } catch {}
    }
  }
  const board = S?.leaderboard;
  const submit = board ? pickMethod(board, ['submitScore', 'submit', 'report', 'setScore', 'update', 'post']) : null;
  if (submit) {
    try {
      Promise.resolve(submit(stats)).catch(() => {});
    } catch {}
  }
  return stats;
}

// --- Ciclo de juego extendido: gameplayEnd al salir definitivamente ---
export function gameplayEnd() {
  const S = sdk();
  const end = pickMethod(S?.game, ['gameplayEnd', 'endGame']);
  if (end) {
    try {
      Promise.resolve(end()).catch(() => {});
      return true;
    } catch {}
  }
  try {
    S?.game?.gameplayStop?.();
  } catch {}
  return false;
}

// --- Anuncios ---
export async function showInterstitialAd() {
  const S = sdk();
  const ads = S?.ads ?? S;
  const show = pickMethod(ads, ['showInterstitial', 'showInterstitialAd', 'interstitial']);
  if (!show) return false;
  try {
    await Promise.resolve(show());
    return true;
  } catch {
    return false;
  }
}

export function showRewardedAd() {
  const S = sdk();
  const ads = S?.ads ?? S;
  const show = pickMethod(ads, ['showRewarded', 'showRewardedAd', 'rewarded']);
  if (!show) return Promise.resolve(false);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok) => {
      if (!settled) {
        settled = true;
        resolve(Boolean(ok));
      }
    };
    try {
      Promise.resolve(show(() => finish(true)))
        .then((result) => {
          if (result && typeof result === 'object') finish(Boolean(result.reward ?? result.rewarded ?? result.success ?? true));
          else if (result === true) finish(true);
        })
        .catch(() => finish(false));
      setTimeout(() => finish(false), 120000);
    } catch {
      finish(false);
    }
  });
}

// --- Respawn solicitado por el portal ---
const respawnListeners = new Set();
export function onRespawnRequest(callback) {
  if (typeof callback === 'function') respawnListeners.add(callback);
  const S = sdk();
  const target = S?.player ?? S?.game ?? S;
  const hook = pickMethod(target, ['onRespawnRequest', 'onRespawn', 'onPlayerRespawn']);
  if (hook) {
    try {
      hook(() => {
        for (const listener of [...respawnListeners]) {
          try {
            listener();
          } catch {}
        }
      });
    } catch {}
  }
  return () => respawnListeners.delete(callback);
}

const stateListeners = new Set();
let stateSdkHooked = false;
function emitPlayerState(state) {
  if (!state) return;
  for (const listener of stateListeners) {
    try {
      listener(state);
    } catch {}
  }
}
async function hookPlayerStates() {
  if (stateSdkHooked) return;
  stateSdkHooked = true;
  const S = await waitForSdk();
  const game = S?.game;
  if (game) {
    for (const name of ['onPlayerState', 'onPlayerUpdate', 'onStateUpdate', 'onRemoteState']) {
      const method = game[name];
      if (typeof method !== 'function') continue;
      try {
        method.call(game, (state) => emitPlayerState(state));
      } catch {}
    }
  }
  setInterval(() => {
    if (!stateListeners.size) return;
    const source = S?.game ?? S?.api;
    for (const name of ['getPlayerStates', 'getStates', 'getRoomState', 'getPlayersState']) {
      const getter = source?.[name];
      if (typeof getter !== 'function') continue;
      try {
        Promise.resolve(getter.call(source)).then((states) => {
          if (Array.isArray(states)) for (const state of states) emitPlayerState(state);
          else if (states && typeof states === 'object') emitPlayerState(states);
        }).catch(() => {});
      } catch {}
      break;
    }
  }, 500);
}
export function onPlayerState(callback) {
  if (typeof callback === 'function') stateListeners.add(callback);
  hookPlayerStates();
  return () => stateListeners.delete(callback);
}

if (typeof window !== 'undefined') {
  window.Boxity = {
    init,
    getPlayer,
    onPlayerJoin,
    onPlayerLeave,
    sendPlayerState,
    getRoomPlayers,
    saveData,
    loadData,
    isCreator,
    submitScore,
    reportDeath,
    gameplayStart,
    gameplayStop,
    gameplayEnd,
    showInterstitialAd,
    showRewardedAd,
    onRespawnRequest,
    getPlatformEnv,
    openMenu,
    onMenu,
    onReset,
    onEmote,
    dressOutfit,
    createCharacter,
    getSettings,
    onSettings,
    reportStats,
    onPlayerState,
    reportEscape,
    showMenu,
    getOutfit,
    getAppearance,
    getAvatarSpec,
  };
}

export async function getAvatarSpec() {
  let S = null;
  try {
    S = await waitForSdk(6000);
  } catch {}
  const avatarApi = S?.avatar ?? null;
  let equipped = null;
  try {
    const eq = avatarApi && typeof avatarApi.getEquipped === 'function' ? await avatarApi.getEquipped() : null;
    if (eq && typeof eq === 'object') equipped = eq;
  } catch {}
  if (!equipped && player.outfit) equipped = { outfitKey: player.outfit };
  let proportions = null;
  try {
    const p = avatarApi && typeof avatarApi.getProportions === 'function' ? await avatarApi.getProportions() : null;
    if (p && typeof p === 'object') {
      proportions = {
        height: Number(p.height) > 0 ? Number(p.height) : 1.8,
        shoulderWidth: Number(p.shoulderWidth) > 0 ? Number(p.shoulderWidth) : 0.5,
        armLength: Number(p.armLength) > 0 ? Number(p.armLength) : 0.75,
      };
    }
  } catch {}
  if (!proportions) {
    const armScale = Number(player.armScale) > 0 ? Number(player.armScale) : 1;
    proportions = { height: 1.8, shoulderWidth: 0.5 * armScale, armLength: 0.75 * armScale };
  }
  let skinTextureUrl = null;
  try {
    if (equipped && avatarApi && typeof avatarApi.getSkinTextureUrlFor === 'function') {
      skinTextureUrl = (await avatarApi.getSkinTextureUrlFor(equipped)) ?? null;
    }
  } catch {}
  return { equipped, proportions, skinTextureUrl, colors: getAppearance() };
}
