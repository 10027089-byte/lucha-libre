import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';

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
        // Patron canonico oficial del Boxity SDK check: se ejecuta UNA sola vez
        window.Legion.SDK.init({ gameSlug: slug, gameId: slug });
        sdkInited = true;
      } catch {}
    }
    // Features del portal se registran EN EL BOOT (no despues de cargar assets):
    // el boton de emotes del dock solo aparece para juegos registrados.
    try {
      if (sdkInited && typeof window.Legion.SDK.game.registerFeature === 'function') {
        window.Legion.SDK.game.registerFeature('emotes');
      }
    } catch {}
    try {
      const told = window.Legion.SDK.environment();
      platformEnv = told && typeof told === 'object' ? { ...told } : (S.environment ?? S.env ?? null);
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
      window.Legion.SDK.onEnvironmentChanged?.((env) => {
        platformEnv = { ...(platformEnv ?? {}), ...(env && typeof env === 'object' ? env : {}) };
      });
    } catch {}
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
    try {
      // Identidad del jugador con el patron canonico: onUserChanged (fire inmediato) + getGuest
      window.Legion.SDK.auth.onUserChanged((changed) => {
        if (changed && typeof changed === 'object') {
          player.id = changed.id ?? changed._id ?? player.id;
          player.name = changed.displayName ?? changed.username ?? changed.name ?? player.name;
          player.guest = false;
        } else {
          try {
            const guest = window.Legion.SDK.auth.getGuest();
            if (guest) player.name = guest.name ?? guest.displayName ?? guest.username ?? player.name;
          } catch {}
          player.guest = true;
        }
      });
    } catch {}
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
  try {
    window.Legion.SDK.leaderboard.submit('kills', kills);
  } catch {}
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
    window.Legion.SDK.game.gameplayStart();
  } catch {}
  try {
    sdk()?.game?.gameplayStart?.();
  } catch {}
}

export function gameplayStop() {
  try {
    window.Legion.SDK.game.gameplayStop();
  } catch {}
  try {
    sdk()?.game?.gameplayStop?.();
  } catch {}
}

export function getPlatformEnv() {
  return platformEnv;
}

export function openMenu() {
  try {
    // Escape siempre abre el menu del portal (el juego no dibuja menu propio)
    window.Legion.SDK.portal.showMenu(true);
    notifyMenu(true);
    return true;
  } catch {}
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
  try {
    window.Legion.SDK.portal.reportEscape();
    return true;
  } catch {}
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
  try {
    window.Legion.SDK.portal.showMenu(Boolean(open));
    notifyMenu(Boolean(open));
    return true;
  } catch {}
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

const RIG_SCALE = 1.8 / 6.4;

function platformStaticUrl() {
  try {
    const env = window.Legion.SDK.environment?.() ?? platformEnv ?? {};
    return env.staticUrl || env.STATIC_URL || env.assetsUrl || '';
  } catch {
    return '';
  }
}

function loadGltf(url) {
  return new Promise((resolve) => {
    try {
      new GLTFLoader().load(url, (gltf) => resolve(gltf?.scene ?? null), undefined, () => resolve(null));
    } catch {
      resolve(null);
    }
  });
}

function attachAccessorySlots(model, equipped) {
  if (!model) return [];
  const slots = [];
  try {
    slots.push(...(window.Legion.SDK.avatar.getAccessorySlots() ?? []));
  } catch {}
  const attached = [];
  for (const slot of slots) {
    const id = equipped?.[slot?.field];
    if (!id || id === '-1' || id === 'undefined') continue;
    let urls = null;
    try {
      urls = window.Legion.SDK.avatar.getAccessoryUrls(slot.field, id);
    } catch {}
    if (!urls?.mesh) continue;
    try {
      new OBJLoader().load(urls.mesh, (piece) => {
        if (urls.texture) {
          try {
            new THREE.TextureLoader().load(urls.texture, (tex) => {
              tex.colorSpace = THREE.SRGBColorSpace;
              piece.traverse((o) => {
                if (o.isMesh) o.material.map = tex;
              });
            });
          } catch {}
        }
        const bone = model.getObjectByName?.(slot.bone) ?? model;
        if (Array.isArray(slot.origin)) piece.position.set(slot.origin[0] ?? 0, slot.origin[1] ?? 0, slot.origin[2] ?? 0);
        if (Array.isArray(slot.dir)) piece.rotation.set(slot.dir[0] ?? 0, slot.dir[1] ?? 0, slot.dir[2] ?? 0);
        if (!slot.inheritScale) piece.scale.multiplyScalar(RIG_SCALE);
        bone.add(piece);
        attached.push({ field: slot.field, id, bone: slot.bone });
        if (slot.mirrorBone) {
          const mirror = model.getObjectByName?.(slot.mirrorBone);
          if (mirror) {
            const mirrored = piece.clone(true);
            mirrored.position.x = -(piece.position.x);
            mirrored.scale.x = -Math.abs(piece.scale.x);
            mirror.add(mirrored);
            attached.push({ field: slot.field, id, bone: slot.mirrorBone, mirrored: true });
          }
        }
      });
    } catch {}
  }
  return attached;
}

// Avatar oficial de Boxity.io para un jugador (local o remoto):
// 1) Character kit: window.Legion.SDK.character.canDress(outfitKey) ->
//    window.Legion.SDK.character.dress({ THREE, GLTFLoader, root, outfitKey })
//    sobre el rig {staticUrl}/avatars/player.glb.
// 2) Fallback: window.Legion.SDK.avatar.getCharacterFor(equipped).glbUrl +
//    TODOS los slots de avatar.getAccessorySlots() (mesh+textura via
//    avatar.getAccessoryUrls(slot.field, id)).
// 3) Fallback final: character.create legacy del SDK.
export async function createCharacter(outfitKey = null) {
  const S = await waitForSdk(4000);
  const key = outfitKey ?? player.outfit ?? null;
  // --- 1) Character kit oficial ---
  try {
    if (key && typeof window.Legion.SDK.character.canDress === 'function') {
      const canDress = await window.Legion.SDK.character.canDress(key);
      if (canDress && typeof window.Legion.SDK.character.dress === 'function') {
        const root = await loadGltf(platformStaticUrl() + '/avatars/player.glb');
        if (root) {
          root.scale.setScalar(RIG_SCALE);
          await window.Legion.SDK.character.dress({ THREE, GLTFLoader, root, outfitKey: key });
          return root;
        }
      }
    }
  } catch {}
  // --- 2) Avatar API: glb de personaje custom + accesorios oficiales ---
  try {
    let equipped = key ? { outfitKey: key } : null;
    if (!equipped && typeof window.Legion.SDK.avatar.getEquipped === 'function') {
      equipped = (await window.Legion.SDK.avatar.getEquipped()) ?? null;
    }
    if (equipped && typeof window.Legion.SDK.avatar.getCharacterFor === 'function') {
      const info = await window.Legion.SDK.avatar.getCharacterFor(equipped);
      if (info?.glbUrl) {
        const model = await loadGltf(info.glbUrl);
        if (model) {
          model.scale.setScalar(RIG_SCALE);
          attachAccessorySlots(model, equipped);
          return model;
        }
      }
    }
  } catch {}
  // --- 3) Fallback legacy ---
  const create = pickMethod(S?.character, ['create', 'createCharacter', 'spawn', 'instantiate']);
  if (!create) return null;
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
  try {
    window.Legion.SDK.game.gameplayEnd();
    return true;
  } catch {}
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
  try {
    if (window.Legion.SDK.ads.isAvailable && !window.Legion.SDK.ads.isAvailable()) return Promise.resolve(false);
  } catch {}
  const S = sdk();
  const ads = S?.ads ?? S;
  const show = pickMethod(ads, ['showRewarded', 'showRewardedAd', 'rewarded'])
    ?? (typeof window.Legion?.SDK?.ads?.showRewarded === 'function' ? window.Legion.SDK.ads.showRewarded.bind(window.Legion.SDK.ads) : null);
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
          if (result && typeof result === 'object') {
            finish(result.status != null ? result.status === 'completed' : Boolean(result.reward ?? result.rewarded ?? result.success ?? true));
          } else if (result === true) finish(true);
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
  try {
    window.Legion.SDK.player.onRespawnRequest(() => {
      for (const listener of [...respawnListeners]) {
        try {
          listener();
        } catch {}
      }
    });
  } catch {}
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

// --- Ajustes del portal: settings.listen por clave (patron canonico) ---
const PORTAL_SETTING_KEYS = ['master_volume', 'music_volume', 'graphics_quality', 'camera_sensitivity'];
export async function listenPortalSettings(handler) {
  const S = await waitForSdk(6000);
  if (!S || !S.settings) return () => {};
  for (const key of PORTAL_SETTING_KEYS) {
    try {
      window.Legion.SDK.settings.listen(key, (value) => {
        try {
          handler({ [key]: value });
        } catch {}
      });
    } catch {}
  }
  try {
    window.Legion.SDK.settings.triggerAll?.();
  } catch {}
  return () => {};
}

// --- Anuncios: pausas (ad breaks), pantallas declaradas y disponibilidad ---
export function onAdBreak(handlers = {}) {
  const onStart = typeof handlers.onStart === 'function' ? handlers.onStart : null;
  const onEnd = typeof handlers.onEnd === 'function' ? handlers.onEnd : null;
  try {
    window.Legion.SDK.ads.onBreakStart(() => {
      try {
        onStart?.();
      } catch {}
    });
  } catch {}
  try {
    window.Legion.SDK.ads.onBreakEnd(() => {
      try {
        onEnd?.();
      } catch {}
    });
  } catch {}
  return () => {};
}

export function declareAdScreens(screens) {
  try {
    window.Legion.SDK.ads.declareScreens(screens);
    return true;
  } catch {}
  return false;
}

export function showAdScreen(type) {
  try {
    if (type === 'menu') {
      window.Legion.SDK.ads.screen('menu');
      return true;
    }
    if (type === 'results') {
      window.Legion.SDK.ads.screen('results');
      return true;
    }
    if (type === 'panel') {
      window.Legion.SDK.ads.screen('panel');
      return true;
    }
    if (type === 'gameplay') {
      window.Legion.SDK.ads.screen('gameplay');
      return true;
    }
    window.Legion.SDK.ads.screen(type);
    return true;
  } catch {}
  return false;
}

export function hideAdScreen() {
  try {
    window.Legion.SDK.ads.hideScreen();
    return true;
  } catch {}
  return false;
}

export function isRewardedAvailable() {
  try {
    return window.Legion.SDK.ads.isAvailable ? Boolean(window.Legion.SDK.ads.isAvailable()) : true;
  } catch {}
  return true;
}

// --- Eventos del portal sobre el jugador: emotes, respawn y pointer lock ---
export function onPlayerEvent(handler) {
  try {
    // Namespace oficial: Legion.SDK.game.registerFeature('emotes')
    if (typeof window.Legion.SDK.game?.registerFeature === 'function') {
      window.Legion.SDK.game.registerFeature('emotes');
    } else if (typeof window.Legion.SDK.registerFeature === 'function') {
      window.Legion.SDK.registerFeature('emotes');
    }
  } catch {}
  try {
    window.Legion.SDK.player.onEvent((event) => {
      const type = event?.type ?? event?.name ?? event?.event ?? null;
      try {
        handler(type, event);
      } catch {}
    });
  } catch {}
  return () => {};
}

// --- Areas reservadas de la UI del portal (toolbar y chat) ---
// [{ id: 'toolbar' | 'chat', left, top, width, height }] en CSS px del juego.
// El HUD del juego NUNCA debe quedar debajo de estas areas.
export function onReservedAreas(handler) {
  try {
    if (typeof window.Legion.SDK.ui.onReservedAreasChange === 'function') {
      window.Legion.SDK.ui.onReservedAreasChange(handler);
    }
  } catch {}
}

// --- Leaderboard canonico definido justo tras init ---
export async function defineLeaderboard() {
  const S = await waitForSdk(6000);
  if (!S) return false;
  try {
    window.Legion.SDK.leaderboard.define([
      { id: 'kills', label: 'Bajas', order: 'desc', mode: 'best', format: 'number', reset: 'weekly' },
    ]);
    return true;
  } catch {}
  return false;
}

// --- Avatar oficial: cambios en tiempo real y slots de accesorios ---
export function onAvatarChanged(callback) {
  if (typeof callback !== 'function') return () => {};
  try {
    window.Legion.SDK.avatar.onAvatarChanged((equipped) => {
      try {
        callback(equipped ?? null);
      } catch {}
    });
  } catch {}
  return () => {};
}

export function getAccessoryMatrix(character, bone) {
  try {
    return window.Legion.SDK.avatar.characterAccessoryMatrix(character, bone) ?? null;
  } catch {}
  return null;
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
    listenPortalSettings,
    onAdBreak,
    declareAdScreens,
    showAdScreen,
    hideAdScreen,
    isRewardedAvailable,
    onPlayerEvent,
    onReservedAreas,
    defineLeaderboard,
    onAvatarChanged,
    getAccessoryMatrix,
    reportEscape,
    showMenu,
    getOutfit,
    getAppearance,
    getAvatarSpec,
    showDeathScreen,
    deathRespawn,
    hideDeathScreen,
  };
}

// --- Death screen oficial de Boxity ---
// window.Legion.SDK.deathScreen.show() devuelve un handle con
// .onCountdown(n => ...) (4,3,2,1,0), .respawn() (false durante el conteo,
// true al llegar a 0) y .hide(). El respawn SIEMPRE pasa por respawn(),
// nunca por un timer propio. Fuera de Boxity el fallback da countdown 0 y
// respawn() true inmediato (un solo code path).
export function showDeathScreen() {
  try {
    if (window.Legion.SDK.deathScreen && typeof window.Legion.SDK.deathScreen.show === 'function') {
      return window.Legion.SDK.deathScreen.show();
    }
  } catch {}
  return {
    onCountdown: (cb) => {
      try {
        cb?.(0);
      } catch {}
    },
    respawn: () => true,
    hide: () => {},
    ready: Promise.resolve(),
  };
}

export function deathRespawn(death) {
  try {
    return Boolean(death?.respawn?.());
  } catch {
    return false;
  }
}

export function hideDeathScreen() {
  try {
    if (window.Legion.SDK.deathScreen) window.Legion.SDK.deathScreen.hide();
  } catch {}
}

export async function getAvatarSpec() {
  let S = null;
  try {
    S = await waitForSdk(6000);
  } catch {}
  const avatarApi = S?.avatar ?? null;
  let equipped = null;
  try {
    const eq = await window.Legion.SDK.avatar.getEquipped();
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
  // Todos los slots de accesorios (hair, mask, neck, chest, waist, hand, shoes, ...)
  let accessorySlots = [];
  try {
    accessorySlots = avatarApi && typeof avatarApi.getAccessorySlots === 'function' ? (await avatarApi.getAccessorySlots()) ?? [] : [];
  } catch {}
  let accessoryUrls = [];
  if (equipped && avatarApi && typeof avatarApi.getAccessoryUrls === 'function') {
    for (const slot of accessorySlots) {
      const id = equipped?.[slot?.field];
      if (!id || id === '-1' || id === 'undefined') continue;
      try {
        const urls = await avatarApi.getAccessoryUrls(slot.field, id);
        if (urls) accessoryUrls.push({ ...slot, id, urls });
      } catch {}
    }
  }
  let skinTextureUrl = null;
  try {
    skinTextureUrl = (equipped
      ? await window.Legion.SDK.avatar.getSkinTextureUrlFor(equipped)
      : await window.Legion.SDK.avatar.getSkinTextureUrl()) ?? null;
  } catch {}
  // Personaje personalizado oficial de Boxity (mismo rig 22 huesos)
  let character = null;
  try {
    character = equipped && typeof window.Legion.SDK.avatar.getCharacterFor === 'function'
      ? (await window.Legion.SDK.avatar.getCharacterFor(equipped)) ?? null
      : null;
  } catch {}
  return {
    equipped,
    proportions,
    skinTextureUrl,
    accessorySlots,
    accessoryUrls,
    character,
    colors: getAppearance(),
  };
}
