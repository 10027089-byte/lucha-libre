export const RARITIES = [
  { id: 'common', name: 'Común', color: '#9ca3af', mult: 1 },
  { id: 'rare', name: 'Raro', color: '#60a5fa', mult: 1.25 },
  { id: 'epic', name: 'Épico', color: '#c084fc', mult: 1.5 },
  { id: 'legendary', name: 'Legendario', color: '#fbbf24', mult: 2 },
];

export const RARITY_BY_ID = Object.fromEntries(RARITIES.map((rarity) => [rarity.id, rarity]));

export const BASE_DURATION = 3000;
export const MAX_UPGRADES = 4;
export const MAX_LEVEL = 1 + MAX_UPGRADES;

export const ABILITIES = [
  { id: 'fury', name: 'Furia', icon: '🔥', rarity: 'rare', price: 300, desc: '+40% de daño durante unos segundos.' },
  { id: 'speed', name: 'Adrenalina', icon: '💨', rarity: 'common', price: 200, desc: '+50% de velocidad de movimiento.' },
  { id: 'armor', name: 'Piel de Acero', icon: '🛡️', rarity: 'epic', price: 650, desc: '-50% de daño recibido.' },
  { id: 'regen', name: 'Segundo Aire', icon: '❤️', rarity: 'rare', price: 400, desc: 'Regenera 15 HP/s mientras dura.' },
  { id: 'leap', name: 'Salto del Campeón', icon: '🦵', rarity: 'common', price: 250, desc: 'Súper salto inmediato.' },
  { id: 'ghost', name: 'Espectro', icon: '👻', rarity: 'legendary', price: 1200, desc: 'Los bots te pierden de vista.' },
  { id: 'magnet', name: 'Imán de Monedas', icon: '🧲', rarity: 'common', price: 180, desc: 'Doble dinero por eliminación.' },
  { id: 'quake', name: 'Sismo', icon: '🌋', rarity: 'epic', price: 700, desc: 'Onda de choque que empuja y daña alrededor.' },
];

export const ABILITY_BY_ID = Object.fromEntries(ABILITIES.map((ability) => [ability.id, ability]));

export function abilityDuration(level = 1) {
  return BASE_DURATION + (Math.max(1, level) - 1) * 750;
}

export function upgradeCost(ability, level = 1) {
  return Math.round((ability?.price ?? 200) * 0.6 * Math.max(1, level));
}
