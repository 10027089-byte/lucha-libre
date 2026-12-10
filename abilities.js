export const RARITIES = [
  { id: 'common', name: 'Común', color: '#9aa5b1' },
  { id: 'rare', name: 'Rara', color: '#4da3ff' },
  { id: 'epic', name: 'Épica', color: '#b06cff' },
  { id: 'mythic', name: 'Mítica', color: '#ff8a3d' },
  { id: 'legendary', name: 'Legendaria', color: '#ffd24b' },
];

export const RARITY_BY_ID = Object.fromEntries(RARITIES.map((rarity) => [rarity.id, rarity]));

export const BASE_DURATION = 3000;
export const MAX_UPGRADES = 4;
export const MAX_LEVEL = 1 + MAX_UPGRADES;

export const ABILITIES = [
  { id: 'dash', name: '💨 Embestida de Luchador', rarity: 'common', price: 0, cooldown: 8000 },
  { id: 'guard', name: '🛡️ Guardia Inquebrantable', rarity: 'common', price: 1000, cooldown: 14000 },
  { id: 'smoke', name: '💨 Bomba de Humo Ninja', rarity: 'common', price: 1000, cooldown: 14000 },
  { id: 'grapple', name: '🧲 Gancho de Cuerda', rarity: 'rare', price: 1500, cooldown: 10000 },
  { id: 'quake', name: '⚡ Onda Sísmica', rarity: 'rare', price: 1500, cooldown: 12000 },
  { id: 'frost', name: '❄️ Aura Congelante', rarity: 'rare', price: 2000, cooldown: 16000 },
  { id: 'vampire', name: '🩸 Vampiro del Ring', rarity: 'epic', price: 3000, cooldown: 18000 },
  { id: 'paralyze', name: '⚡ Relámpago Paralizante', rarity: 'epic', price: 3500, cooldown: 15000 },
  { id: 'decoy', name: '🪞 Clon Señuelo', rarity: 'epic', price: 4000, cooldown: 16000 },
  { id: 'rocket', name: '🚀 Salto Cohete', rarity: 'mythic', price: 6000, cooldown: 14000 },
  { id: 'fury', name: '🔥 Furia de Campeón', rarity: 'mythic', price: 7500, cooldown: 20000 },
  { id: 'ghost', name: '👻 Paso Fantasma', rarity: 'mythic', price: 9000, cooldown: 18000 },
  { id: 'explosive', name: '🔫 Munición Explosiva', rarity: 'legendary', price: 15000, cooldown: 22000 },
  { id: 'vortex', name: '🧲 Vórtice de Atracción', rarity: 'legendary', price: 20000, cooldown: 18000 },
  { id: 'godmode', name: '👑 Modo Dios del Ring', rarity: 'legendary', price: 35000, cooldown: 30000 },
];

export const ABILITY_BY_ID = Object.fromEntries(ABILITIES.map((ability) => [ability.id, ability]));

export function abilityDuration(level) {
  return BASE_DURATION + (Math.max(1, Math.min(MAX_LEVEL, level)) - 1) * 1000;
}

export function upgradeCost(ability, level) {
  if (level >= MAX_LEVEL) return null;
  if (ability.price === 0) return Math.round(500 * Math.pow(2.5, level - 1));
  return Math.round(ability.price * Math.pow(2.5, level - 1));
}
