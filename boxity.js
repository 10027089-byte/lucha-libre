// Adaptador local temporal: reemplaza estas funciones por la SDK de Boxity al conectarla.
const player = {
  id: `local-${Math.random().toString(36).slice(2, 9)}`,
  name: 'Luchador',
};
const listeners = { join: new Set(), leave: new Set() };
let playerState = {};

export async function init() {
  for (const listener of listeners.join) listener(player);
  return player;
}

export function getPlayer() {
  return player;
}

export function onPlayerJoin(callback) {
  listeners.join.add(callback);
  return () => listeners.join.delete(callback);
}

export function onPlayerLeave(callback) {
  listeners.leave.add(callback);
  return () => listeners.leave.delete(callback);
}

export function sendPlayerState(state) {
  playerState = { ...playerState, ...state };
  return playerState;
}

export function saveData(key, value) {
  localStorage.setItem(`lucha-libre:${key}`, JSON.stringify(value));
}

export function loadData(key, fallback = null) {
  const stored = localStorage.getItem(`lucha-libre:${key}`);
  return stored === null ? fallback : JSON.parse(stored);
}

export function isCreator() {
  return import.meta.env.DEV;
}