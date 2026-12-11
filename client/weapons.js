import * as THREE from 'three';

export const WEAPONS = [
  { id: 'knife', name: 'Cuchillo Táctico', slot: 'melee', price: 0, dmg: 30, rpm: 190, range: 2.2, twoHanded: false },
  { id: 'fists', name: 'Puños / Muñequeras', slot: 'melee', price: 0, dmg: 12, rpm: 150, range: 2.6, twoHanded: true },
  { id: 'bat', name: 'Bate de Béisbol', slot: 'melee', price: 140, dmg: 26, rpm: 90, range: 3.2, twoHanded: true },
  { id: 'pipe', name: 'Tubería de Acero', slot: 'melee', price: 260, dmg: 22, rpm: 110, range: 3, twoHanded: false },
  { id: 'chair', name: 'Silla Metálica', slot: 'melee', price: 450, dmg: 34, rpm: 60, range: 3, twoHanded: true },
  { id: 'extinguisher', name: 'Extintor', slot: 'melee', price: 750, dmg: 28, rpm: 80, range: 3, twoHanded: false },
  { id: 'hammer', name: 'Martillo de Campeón', slot: 'melee', price: 15000, dmg: 60, rpm: 45, range: 3.4, twoHanded: true },

  { id: 'pistol', name: 'Pistola', slot: 'gun1', price: 0, dmg: 16, rpm: 300, mag: 12, reserve: 120, spread: 0.014, range: 55, auto: false, twoHanded: false },
  { id: 'revolver', name: 'Revólver Pesado', slot: 'gun1', price: 650, dmg: 38, rpm: 110, mag: 6, reserve: 120, spread: 0.008, range: 65, auto: false, twoHanded: false },
  { id: 'duals', name: 'Pistolas Duales', slot: 'gun1', price: 1400, dmg: 14, rpm: 420, mag: 24, reserve: 120, spread: 0.03, range: 45, auto: false, twoHanded: true },

  { id: 'ak27', name: 'AK-27', slot: 'gun2', price: 0, dmg: 22, rpm: 600, mag: 30, reserve: 120, spread: 0.02, range: 90, auto: true, twoHanded: true },
  { id: 'shotgun', name: 'Escopeta de Corredera', slot: 'gun2', price: 2500, dmg: 14, pellets: 7, rpm: 70, mag: 6, reserve: 120, spread: 0.07, range: 30, auto: false, twoHanded: true },
  { id: 'sniper', name: 'Rifle Francotirador', slot: 'gun2', price: 6000, dmg: 95, rpm: 40, mag: 5, reserve: 120, spread: 0.001, range: 220, auto: false, twoHanded: true, scope: true },
  { id: 'mg', name: 'Ametralladora Pesada', slot: 'gun2', price: 100000, killsReq: 2000, dmg: 18, rpm: 900, mag: 100, reserve: 200, spread: 0.035, range: 100, auto: true, twoHanded: true },
];

export const WEAPON_BY_ID = Object.fromEntries(WEAPONS.map((weapon) => [weapon.id, weapon]));

export const SLOT_LABELS = {
  melee: '👊 Lucha',
  gun1: '🔫 Pistolas',
  gun2: '🔥 Armas',
  explosive: '💣 Bombas',
  heal: '🏥 Kit',
};

const mats = {};
function mat(key, color, opts = {}) {
  if (!mats[key]) {
    mats[key] = new THREE.MeshStandardMaterial({
      color,
      roughness: opts.rough ?? 0.5,
      metalness: opts.metal ?? 0.4,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 1,
    });
  }
  return mats[key];
}

const STEEL = () => mat('steel', 0x3a3f46, { rough: 0.35, metal: 0.85 });
const DARK = () => mat('dark', 0x23262b, { rough: 0.45, metal: 0.7 });
const WOOD = () => mat('wood', 0x7a4f28, { rough: 0.65, metal: 0.05 });
const POLY = () => mat('poly', 0x2e3338, { rough: 0.7, metal: 0.15 });
const GOLD = () => mat('gold', 0xc9a227, { rough: 0.3, metal: 0.9 });
const GLOW = () => mat('glow', 0x66ff66, { emissive: 0x22aa22, emissiveIntensity: 2, rough: 0.4 });
const REDGLOW = () => mat('redglow', 0xff5544, { emissive: 0xaa2211, emissiveIntensity: 1.6 });

function box(w, h, d, material, x = 0, y = 0, z = 0, rot = null) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (rot) mesh.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  return mesh;
}

function cyl(rt, rb, h, material, x = 0, y = 0, z = 0, seg = 12, rot = null) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  mesh.position.set(x, y, z);
  if (rot) mesh.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  return mesh;
}

function addGrips(group, rightPos, leftPos) {
  const rightGrip = new THREE.Object3D();
  rightGrip.name = 'rightGrip';
  rightGrip.position.copy(rightPos);
  group.add(rightGrip);
  group.userData.rightGrip = rightGrip;
  if (leftPos) {
    const leftGrip = new THREE.Object3D();
    leftGrip.name = 'leftGrip';
    leftGrip.position.copy(leftPos);
    group.add(leftGrip);
    group.userData.leftGrip = leftGrip;
  }
}

function addMuzzle(group, pos) {
  const muzzle = new THREE.Object3D();
  muzzle.name = 'muzzle';
  muzzle.position.copy(pos);
  group.add(muzzle);
  group.userData.muzzle = muzzle;
}

function buildPistol() {
  const g = new THREE.Group();
  const slide = box(0.07, 0.075, 0.34, STEEL(), 0, 0.05, -0.06);
  slide.name = 'slide';
  g.add(slide);
  for (let i = 0; i < 4; i++) g.add(box(0.074, 0.008, 0.02, DARK(), 0, 0.05, -0.16 + i * 0.06));
  g.add(cyl(0.018, 0.018, 0.36, DARK(), 0, 0.05, -0.06, 10, [Math.PI / 2, 0, 0]));
  g.add(box(0.02, 0.025, 0.03, DARK(), 0, 0.095, -0.2));
  g.add(box(0.02, 0.025, 0.03, DARK(), 0, 0.095, 0.06));
  g.add(box(0.008, 0.012, 0.008, GLOW(), 0, 0.112, -0.2));
  g.add(box(0.012, 0.012, 0.012, GLOW(), 0, 0.106, 0.06));
  const grip = box(0.065, 0.17, 0.09, POLY(), 0, -0.07, 0.08, [0.25, 0, 0]);
  g.add(grip);
  g.add(box(0.07, 0.05, 0.095, WOOD(), 0, -0.12, 0.1, [0.25, 0, 0]));
  g.add(box(0.06, 0.02, 0.1, DARK(), 0, -0.015, 0.03));
  g.add(box(0.018, 0.05, 0.02, DARK(), 0, -0.03, 0.01));
  g.add(box(0.03, 0.02, 0.05, STEEL(), 0, -0.005, 0.02, [0, 0, 0.6]));
  const mag = box(0.05, 0.12, 0.07, DARK(), 0, -0.1, 0.09);
  mag.name = 'mag';
  g.add(mag);
  addGrips(g, new THREE.Vector3(0, -0.06, 0.08), null);
  addMuzzle(g, new THREE.Vector3(0, 0.05, -0.25));
  g.userData.slide = slide;
  g.userData.mag = mag;
  return g;
}

function buildRevolver() {
  const g = new THREE.Group();
  g.add(box(0.06, 0.07, 0.26, STEEL(), 0, 0.06, -0.1));
  g.add(cyl(0.016, 0.016, 0.3, DARK(), 0, 0.06, -0.12, 10, [Math.PI / 2, 0, 0]));
  const cylMesh = cyl(0.05, 0.05, 0.11, STEEL(), 0, 0.05, 0.06, 8);
  cylMesh.rotation.x = Math.PI / 2;
  cylMesh.name = 'cyl';
  g.add(cylMesh);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(cyl(0.012, 0.012, 0.115, DARK(), Math.cos(a) * 0.028, 0.05 + Math.sin(a) * 0.028, 0.06, 6, [Math.PI / 2, 0, 0]));
  }
  g.add(box(0.018, 0.024, 0.03, DARK(), 0, 0.1, -0.2));
  g.add(box(0.008, 0.012, 0.01, GLOW(), 0, 0.116, -0.2));
  g.add(box(0.06, 0.16, 0.08, WOOD(), 0, -0.06, 0.1, [0.35, 0, 0]));
  g.add(box(0.065, 0.045, 0.085, GOLD(), 0, -0.1, 0.12, [0.35, 0, 0]));
  g.add(box(0.016, 0.045, 0.016, STEEL(), 0, -0.01, 0.02, [0, 0, 0.3]));
  addGrips(g, new THREE.Vector3(0, -0.05, 0.1), null);
  addMuzzle(g, new THREE.Vector3(0, 0.06, -0.28));
  g.userData.cyl = cylMesh;
  return g;
}

function buildDuals() {
  const g = new THREE.Group();
  const right = buildPistol();
  right.position.set(0, 0, -0.02);
  g.add(right);
  const left = buildPistol();
  left.scale.x = -1;
  left.position.set(-0.28, -0.02, -0.02);
  g.add(left);
  g.userData.primary = right;
  g.userData.secondary = left;
  g.userData.slide = right.userData.slide;
  g.userData.mag = right.userData.mag;
  addGrips(g, new THREE.Vector3(0, -0.06, 0.06), new THREE.Vector3(-0.28, -0.08, 0.06));
  addMuzzle(g, new THREE.Vector3(0, 0.05, -0.27));
  return g;
}

function buildAK27() {
  const g = new THREE.Group();
  const receiver = box(0.08, 0.09, 0.5, STEEL(), 0, 0.02, -0.05);
  g.add(receiver);
  g.add(cyl(0.02, 0.02, 0.5, DARK(), 0, 0.05, -0.5, 10, [Math.PI / 2, 0, 0]));
  g.add(cyl(0.032, 0.032, 0.1, DARK(), 0, 0.05, -0.68, 10, [Math.PI / 2, 0, 0]));
  g.add(box(0.07, 0.07, 0.22, WOOD(), 0, 0.045, -0.42));
  for (let i = 0; i < 3; i++) g.add(box(0.075, 0.012, 0.015, DARK(), 0, 0.045, -0.48 + i * 0.055));
  const slide = box(0.05, 0.05, 0.2, DARK(), 0, 0.085, -0.1);
  slide.name = 'slide';
  g.add(slide);
  g.add(box(0.05, 0.06, 0.06, GOLD(), 0, 0.085, -0.22));
  g.add(box(0.02, 0.04, 0.02, DARK(), 0, 0.1, -0.7));
  g.add(box(0.014, 0.02, 0.014, GLOW(), 0, 0.125, -0.7));
  g.add(box(0.09, 0.16, 0.1, POLY(), 0, -0.09, 0.12, [0.3, 0, 0]));
  g.add(box(0.1, 0.06, 0.12, WOOD(), 0, -0.05, 0.04));
  const mag = box(0.055, 0.2, 0.09, POLY(), 0, -0.13, -0.08, [0.35, 0, 0]);
  mag.name = 'mag';
  g.add(mag);
  g.add(box(0.07, 0.14, 0.22, WOOD(), 0, -0.01, 0.32, [-0.12, 0, 0]));
  g.add(box(0.02, 0.05, 0.02, DARK(), 0, -0.03, 0.02));
  addGrips(g, new THREE.Vector3(0, -0.09, 0.14), new THREE.Vector3(0, -0.02, -0.42));
  addMuzzle(g, new THREE.Vector3(0, 0.05, -0.74));
  g.userData.slide = slide;
  g.userData.mag = mag;
  return g;
}

function buildShotgun() {
  const g = new THREE.Group();
  g.add(box(0.075, 0.09, 0.45, STEEL(), 0, 0.02, -0.02));
  g.add(cyl(0.026, 0.026, 0.62, DARK(), 0, 0.06, -0.42, 10, [Math.PI / 2, 0, 0]));
  g.add(cyl(0.02, 0.02, 0.5, DARK(), 0, 0.02, -0.38, 10, [Math.PI / 2, 0, 0]));
  const pump = box(0.08, 0.07, 0.16, WOOD(), 0, 0.02, -0.38);
  g.add(pump);
  g.add(box(0.09, 0.15, 0.11, WOOD(), 0, -0.05, 0.14, [0.32, 0, 0]));
  g.add(box(0.08, 0.12, 0.24, WOOD(), 0, 0, 0.34, [-0.1, 0, 0]));
  g.add(box(0.016, 0.022, 0.016, GLOW(), 0, 0.08, -0.7));
  const bolt = box(0.035, 0.035, 0.06, GOLD(), 0.05, 0.02, 0.16);
  bolt.name = 'bolt';
  g.add(bolt);
  g.add(box(0.02, 0.05, 0.02, DARK(), 0, -0.03, 0.05));
  addGrips(g, new THREE.Vector3(0, -0.06, 0.16), new THREE.Vector3(0, 0, -0.38));
  addMuzzle(g, new THREE.Vector3(0, 0.06, -0.74));
  g.userData.pump = pump;
  g.userData.bolt = bolt;
  return g;
}

function buildSniper() {
  const g = new THREE.Group();
  g.add(box(0.07, 0.085, 0.55, STEEL(), 0, 0.02, -0.05));
  g.add(cyl(0.018, 0.018, 0.7, DARK(), 0, 0.05, -0.6, 10, [Math.PI / 2, 0, 0]));
  g.add(cyl(0.03, 0.03, 0.08, DARK(), 0, 0.05, -0.9, 10, [Math.PI / 2, 0, 0]));
  const scope = cyl(0.045, 0.045, 0.34, DARK(), 0, 0.13, -0.12, 14, [Math.PI / 2, 0, 0]);
  g.add(scope);
  g.add(cyl(0.052, 0.052, 0.05, DARK(), 0, 0.13, -0.28, 14, [Math.PI / 2, 0, 0]));
  g.add(cyl(0.008, 0.008, 0.01, GLOW(), 0, 0.13, -0.3, 8, [Math.PI / 2, 0, 0]));
  g.add(box(0.02, 0.05, 0.02, DARK(), 0, 0.08, 0.02));
  g.add(box(0.02, 0.05, 0.02, DARK(), 0, 0.08, -0.26));
  const bolt = cyl(0.014, 0.014, 0.09, GOLD(), 0.06, 0.04, 0.1, 8, [0, 0, Math.PI / 2]);
  bolt.name = 'bolt';
  g.add(bolt);
  g.add(box(0.085, 0.16, 0.1, POLY(), 0, -0.09, 0.14, [0.28, 0, 0]));
  const mag = box(0.05, 0.12, 0.1, DARK(), 0, -0.09, -0.06);
  mag.name = 'mag';
  g.add(mag);
  g.add(box(0.08, 0.13, 0.26, POLY(), 0, -0.01, 0.36, [-0.08, 0, 0]));
  g.add(box(0.1, 0.02, 0.3, POLY(), 0, -0.03, 0.42));
  g.add(box(0.02, 0.05, 0.02, DARK(), 0, -0.03, 0.03));
  addGrips(g, new THREE.Vector3(0, -0.09, 0.16), new THREE.Vector3(0, -0.02, -0.4));
  addMuzzle(g, new THREE.Vector3(0, 0.05, -0.95));
  g.userData.bolt = bolt;
  g.userData.mag = mag;
  return g;
}

function buildMG() {
  const g = new THREE.Group();
  g.add(box(0.14, 0.16, 0.5, DARK(), 0, 0, -0.05));
  const barrels = new THREE.Group();
  barrels.name = 'barrels';
  barrels.position.set(0, 0.02, -0.4);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const b = cyl(0.022, 0.022, 0.6, STEEL(), Math.cos(a) * 0.045, Math.sin(a) * 0.045, -0.3, 8, [Math.PI / 2, 0, 0]);
    barrels.add(b);
  }
  g.add(barrels);
  g.add(cyl(0.09, 0.09, 0.1, STEEL(), 0, 0.02, -0.36, 12, [Math.PI / 2, 0, 0]));
  g.add(box(0.06, 0.08, 0.2, DARK(), 0, 0.14, -0.3));
  g.add(box(0.05, 0.14, 0.08, POLY(), 0, 0.2, -0.2));
  g.add(box(0.12, 0.18, 0.12, POLY(), 0, -0.12, 0.12, [0.3, 0, 0]));
  g.add(box(0.14, 0.2, 0.18, GOLD(), 0, -0.06, -0.05, [0.25, 0, 0]));
  g.add(box(0.05, 0.16, 0.06, DARK(), 0, -0.02, 0.06));
  g.add(box(0.1, 0.14, 0.2, POLY(), 0, -0.02, 0.3, [-0.1, 0, 0]));
  addGrips(g, new THREE.Vector3(0, -0.1, 0.14), new THREE.Vector3(0, 0.17, -0.3));
  addMuzzle(g, new THREE.Vector3(0, 0.02, -0.72));
  g.userData.barrels = barrels;
  return g;
}

function buildBat() {
  const g = new THREE.Group();
  g.add(cyl(0.035, 0.045, 0.3, DARK(), 0, -0.15, 0, 10));
  g.add(cyl(0.045, 0.065, 0.5, WOOD(), 0, 0.25, 0, 12));
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), WOOD());
  tip.position.set(0, 0.5, 0);
  g.add(tip);
  g.add(cyl(0.037, 0.037, 0.04, GOLD(), 0, 0.02, 0, 10));
  addGrips(g, new THREE.Vector3(0, -0.12, 0), new THREE.Vector3(0, -0.24, 0));
  return g;
}

function buildPipe() {
  const g = new THREE.Group();
  g.add(cyl(0.028, 0.028, 0.85, STEEL(), 0, 0.1, 0, 10));
  g.add(cyl(0.036, 0.036, 0.08, STEEL(), 0, 0.5, 0, 10));
  g.add(cyl(0.036, 0.036, 0.08, STEEL(), 0, -0.28, 0, 10));
  for (let i = 0; i < 3; i++) g.add(cyl(0.03, 0.03, 0.03, DARK(), 0, -0.05 + i * 0.09, 0, 10));
  addGrips(g, new THREE.Vector3(0, -0.2, 0), null);
  return g;
}

function buildChair() {
  const g = new THREE.Group();
  const seatMat = mat('chairseat', 0x4a6fa5, { rough: 0.5, metal: 0.5 });
  g.add(box(0.5, 0.04, 0.45, seatMat, 0, 0, 0));
  g.add(box(0.5, 0.55, 0.04, seatMat, 0, 0.3, -0.22));
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    g.add(box(0.04, 0.45, 0.04, STEEL(), sx * 0.22, -0.25, sz * 0.18));
  }
  g.add(box(0.52, 0.05, 0.05, STEEL(), 0, 0.02, -0.2));
  g.add(box(0.52, 0.05, 0.05, STEEL(), 0, 0.02, 0.2));
  addGrips(g, new THREE.Vector3(0.24, 0.02, 0.16), new THREE.Vector3(-0.24, 0.02, 0.16));
  return g;
}

function buildExtinguisher() {
  const g = new THREE.Group();
  const body = cyl(0.09, 0.09, 0.45, mat('ext', 0xc23b2e, { rough: 0.4, metal: 0.5 }), 0, 0.08, 0, 14);
  g.add(body);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('ext', 0xc23b2e, { rough: 0.4, metal: 0.5 }));
  dome.position.set(0, 0.3, 0);
  g.add(dome);
  g.add(cyl(0.025, 0.025, 0.08, STEEL(), 0, 0.38, 0, 10));
  g.add(box(0.1, 0.03, 0.04, STEEL(), 0.05, 0.42, 0));
  g.add(box(0.03, 0.08, 0.03, DARK(), 0.09, 0.38, 0));
  const hose = cyl(0.012, 0.012, 0.3, DARK(), -0.08, 0.28, 0, 8, [0, 0, 0.5]);
  g.add(hose);
  g.add(box(0.06, 0.05, 0.02, REDGLOW(), 0, 0.12, 0.09));
  addGrips(g, new THREE.Vector3(0, -0.12, 0), null);
  return g;
}

function buildHammer() {
  const g = new THREE.Group();
  g.add(cyl(0.03, 0.035, 0.55, WOOD(), 0, 0.05, 0, 10));
  g.add(box(0.3, 0.13, 0.13, STEEL(), 0, 0.38, 0));
  g.add(box(0.1, 0.15, 0.15, DARK(), 0.17, 0.38, 0));
  g.add(cyl(0.045, 0.045, 0.02, GOLD(), -0.16, 0.38, 0, 12, [0, 0, Math.PI / 2]));
  g.add(cyl(0.032, 0.032, 0.06, GOLD(), 0, -0.22, 0, 10));
  addGrips(g, new THREE.Vector3(0, -0.05, 0), new THREE.Vector3(0, -0.2, 0));
  return g;
}

function buildKnife() {
  const g = new THREE.Group();
  g.add(cyl(0.022, 0.026, 0.16, DARK(), 0, -0.1, 0, 10));
  for (let i = 0; i < 3; i++) g.add(cyl(0.024, 0.024, 0.008, GOLD(), 0, -0.04 - i * 0.045, 0, 10));
  g.add(box(0.085, 0.022, 0.05, STEEL(), 0, 0.02, 0));
  const blade = box(0.016, 0.3, 0.045, STEEL(), 0, 0.18, 0);
  g.add(blade);
  const edge = box(0.01, 0.28, 0.012, GOLD(), 0, 0.17, -0.026);
  g.add(edge);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.023, 0.08, 4), STEEL());
  tip.position.set(0, 0.37, 0);
  g.add(tip);
  g.add(box(0.004, 0.26, 0.008, REDGLOW(), 0, 0.18, 0.026));
  addGrips(g, new THREE.Vector3(0, -0.1, 0), null);
  return g;
}

const BUILDERS = {
  knife: buildKnife,
  pistol: buildPistol,
  revolver: buildRevolver,
  duals: buildDuals,
  ak27: buildAK27,
  shotgun: buildShotgun,
  sniper: buildSniper,
  mg: buildMG,
  bat: buildBat,
  pipe: buildPipe,
  chair: buildChair,
  extinguisher: buildExtinguisher,
  hammer: buildHammer,
};

export function buildWeaponModel(id) {
  const builder = BUILDERS[id];
  const group = builder ? builder() : new THREE.Group();
  group.traverse((obj) => {
    obj.frustumCulled = false;
  });
  return group;
}

export function weaponSlots() {
  return {
    melee: WEAPONS.filter((w) => w.slot === 'melee').map((w) => w.id),
    gun1: WEAPONS.filter((w) => w.slot === 'gun1').map((w) => w.id),
    gun2: WEAPONS.filter((w) => w.slot === 'gun2').map((w) => w.id),
  };
}
