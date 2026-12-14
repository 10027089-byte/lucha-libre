import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WEAPONS, WEAPON_BY_ID, SLOT_LABELS, buildWeaponModel } from './weapons.js';
import { ITEMS, ITEM_BY_ID, buildItemModel } from './items.js';
import { ABILITY_BY_ID, abilityDuration, upgradeCost, MAX_LEVEL } from './abilities.js';
import * as sounds from './sounds.js';
import { createVision } from './vision.js';
import { createMovimientos, trySlide, SLIDE_SPEED } from './movimientos.js';
import * as Boxity from './boxity.js';
import './styles.css';

const ROUND_TIME = 240;
const LOBBY_Y = 65;
const SPAWN = new THREE.Vector3(-38, LOBBY_Y, 0);
const TOWN_OFFSET = new THREE.Vector3(2000, 0, 0);
const TOWN_JUMP = new THREE.Vector3(TOWN_OFFSET.x, 48, TOWN_OFFSET.z);
const FFA_PLANE = new THREE.Vector3(TOWN_OFFSET.x, 52, -40);
const BLUE_PLANE = new THREE.Vector3(TOWN_OFFSET.x - 60, 52, 0);
const RED_PLANE = new THREE.Vector3(TOWN_OFFSET.x + 60, 52, 0);
const EYE_HEIGHT = 1.62;
const CROUCH_EYE = 1.05;
const GRAVITY = 22;
const PARACHUTE_FALL = 4.5;

const ui = {};
for (const id of ['hud', 'room-count', 'room-status', 'health', 'damage', 'money', 'kills', 'medkits', 'bombs', 'ability', 'ammo', 'mute', 'zone', 'weapon-label', 'round-clock', 'team-score', 'shop-modal', 'shop-title', 'shop-tabs', 'shop-items', 'shop-close', 'shop-ad', 'quick-bar', 'mode-panel', 'mode-ffa', 'mode-teams', 'simulate-16', 'debug-toggle', 'deploy-countdown', 'hotbar', 'touch-controls', 'move-pad', 'joy-knob', 'minimap', 'damage-vignette', 'damage-indicator', 'crosshair', 'toast', 'podium', 'podium-list', 'podium-next', 'death-panel', 'respawn-btn']) {
  const el = document.getElementById(id);
  ui[id] = el;
  ui[id.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = el;
}
const canvas = document.getElementById('world');

const toastEl = ui.toast;
let toastTimer = 0;
function toast(text, ms = 2200) {
  if (!toastEl) return;
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
}

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8ec9ef);
scene.fog = new THREE.Fog(0x8ec9ef, 90, 260);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.08, 400);
camera.rotation.order = 'YXZ';

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x51586a, 1.05));
const sun = new THREE.DirectionalLight(0xfff3d6, 1.15);
sun.position.set(40, 90, 30);
scene.add(sun);

const colliders = [];
function addColliderBox(min, max) {
  colliders.push({ min: min.clone(), max: max.clone() });
}
function addColliderMesh(mesh) {
  mesh.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(mesh);
  colliders.push({ min: box.min.clone(), max: box.max.clone() });
}

function addPieceCollider(w, h, d, x, y, z) {
  colliders.push({
    min: new THREE.Vector3(x - w / 2, y - h / 2, z - d / 2),
    max: new THREE.Vector3(x + w / 2, y + h / 2, z + d / 2),
  });
}

function makePieceBuilder() {
  const geos = [];
  return {
    add(w, h, d, x, y, z, rotY = 0, rotZ = 0) {
      const g = new THREE.BoxGeometry(w, h, d);
      if (rotZ) g.rotateZ(rotZ);
      if (rotY) g.rotateY(rotY);
      g.translate(x, y, z);
      geos.push(g);
    },
    addCyl(rt, rb, h, x, y, z, seg = 10) {
      const g = new THREE.CylinderGeometry(rt, rb, h, seg);
      g.translate(x, y, z);
      geos.push(g);
    },
    count() { return geos.length; },
    flush(color, { metalness = 0.1, emissive = 0x000000, emissiveIntensity = 1, rough = 0.85 } = {}) {
      if (!geos.length) return null;
      const merged = BufferGeometryUtils.mergeGeometries(geos, false);
      geos.length = 0;
      const mesh = new THREE.Mesh(merged, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness, emissive, emissiveIntensity }));
      scene.add(mesh);
      return mesh;
    },
  };
}

function solid(w, h, d, color, x, y, z, { collide = true, rotY = 0 } = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  scene.add(mesh);
  if (collide) addColliderMesh(mesh);
  return mesh;
}

function makeHeli(group, x, y, z, colorBody) {
  const body = new THREE.Group();
  const hull = [];
  const dark = [];
  const trim = [];
  const addB = (arr, w, h, d, px, py, pz, ry = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g.translate(px, py, pz); arr.push(g); };
  const addC = (arr, rt, rb, h, px, py, pz, seg = 10) => { const g = new THREE.CylinderGeometry(rt, rb, h, seg); g.translate(px, py, pz); arr.push(g); };
  // --- fuselaje (cabina, vientre, morro, techo, cola, aleta, estabilizador) ---
  addB(hull, 5, 2.2, 7, 0, 2.1, 0);
  addB(hull, 4.6, 1.2, 6.4, 0, 0.9, 0);
  addB(hull, 3.6, 1.5, 1.7, 0, 1.95, -4.05);
  addB(hull, 4.9, 0.28, 7.1, 0, 3.32, 0);
  addB(hull, 0.7, 0.7, 5, 0, 2.4, 5.4);
  addB(hull, 0.22, 1.9, 1, 0, 3.45, 7.4);
  addB(hull, 3.2, 0.14, 0.55, 0, 2.95, 6.9);
  addB(hull, 0.5, 0.4, 1.2, 0, 0.75, 3.6);
  // --- marcos de puertas y ventanas laterales ---
  for (const sx of [-1, 1]) {
    addB(dark, 0.1, 1.4, 0.1, sx * 2.48, 1.6, -1.2);
    addB(dark, 0.1, 1.4, 0.1, sx * 2.48, 1.6, 1.6);
    addB(dark, 0.1, 0.1, 2.9, sx * 2.48, 2.25, 0.2);
    addB(dark, 0.1, 0.1, 2.9, sx * 2.48, 0.95, 0.2);
    addB(dark, 0.7, 0.08, 0.5, sx * 2.2, 0.06, -1.9);
  }
  // --- cristales ---
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fd8ef, roughness: 0.1, metalness: 0.6, transparent: true, opacity: 0.5 });
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(4.1, 1.5, 0.12), glassMat);
  windshield.position.set(0, 2.35, -3.15);
  windshield.rotation.x = -0.28;
  body.add(windshield);
  for (const sx of [-1, 1]) {
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 2.7), glassMat);
    sideGlass.position.set(sx * 2.5, 1.62, 0.2);
    body.add(sideGlass);
  }
  const topGlass = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 1.4), glassMat);
  topGlass.position.set(0, 3.28, -2.3);
  body.add(topGlass);
  // --- asientos (piloto + 3 pasajeros) ---
  for (const [sx, sz] of [[-0.95, -1.7], [0.95, -1.7], [-0.95, 0.9], [0.95, 0.9]]) {
    addB(dark, 0.85, 0.14, 0.85, sx, 1.05, sz);
    addB(dark, 0.85, 0.75, 0.14, sx, 1.5, sz + 0.38);
  }
  addB(dark, 3.4, 0.1, 3.4, 0, 0.55, -0.4);
  // --- patines ---
  for (const sx of [-1, 1]) {
    addB(dark, 0.22, 0.22, 5.6, sx * 1.7, 0.1, 0.2);
    addB(dark, 0.14, 0.85, 0.14, sx * 1.7, 0.6, -1.6);
    addB(dark, 0.14, 0.85, 0.14, sx * 1.7, 0.6, 1.8);
  }
  // --- mastil y rotor principal (4 aspas fusionadas) ---
  addC(dark, 0.16, 0.2, 0.7, 0, 3.65, 0, 8);
  addC(dark, 0.42, 0.42, 0.22, 0, 3.98, 0, 12);
  const rotorGeos = [];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.BoxGeometry(9.4, 0.09, 0.46);
    g.rotateY((i / 4) * Math.PI * 2);
    rotorGeos.push(g);
  }
  const rotor = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(rotorGeos, false), new THREE.MeshStandardMaterial({ color: 0x24272c, roughness: 0.6 }));
  rotor.position.y = 4.12;
  body.add(rotor);
  // --- rotor de cola (3 aspas fusionadas) ---
  const tailGeos = [];
  for (let i = 0; i < 3; i++) {
    const g = new THREE.BoxGeometry(0.07, 2.3, 0.26);
    g.rotateX((i / 3) * Math.PI);
    tailGeos.push(g);
  }
  const tailRotor = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(tailGeos, false), new THREE.MeshStandardMaterial({ color: 0x24272c, roughness: 0.6 }));
  tailRotor.position.set(0.52, 3.45, 7.4);
  body.add(tailRotor);
  // --- antena, foco y escapes ---
  addB(trim, 0.05, 1.1, 0.05, 0.8, 4.3, 2.2);
  addC(trim, 0.16, 0.2, 0.24, 0, 0.45, -4.3, 10);
  for (const sx of [-1, 1]) addC(dark, 0.14, 0.14, 1.0, sx * 1.6, 0.95, 3.4, 8);
  const hullMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(hull, false), new THREE.MeshStandardMaterial({ color: colorBody, roughness: 0.5, metalness: 0.4 }));
  const darkMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(dark, false), new THREE.MeshStandardMaterial({ color: 0x2c3138, roughness: 0.65, metalness: 0.3 }));
  const trimMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(trim, false), new THREE.MeshStandardMaterial({ color: 0xd8d3c4, roughness: 0.7 }));
  body.add(hullMesh, darkMesh, trimMesh);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffe08a, emissiveIntensity: 1.6 }));
  lamp.position.set(0, 0.62, -4.45);
  body.add(lamp);
  body.position.set(x, y, z);
  body.traverse((o) => { o.frustumCulled = false; });
  group.add(body);
  return { body, rotor, tailRotor };
}

const heliRotors = [];
const deployPlanes = {};
function buildDeployPlane(key, pos, colorBody) {
  const h = makeHeli(scene, pos.x, pos.y, pos.z, colorBody);
  h.key = key;
  h.floor = {
    min: new THREE.Vector3(pos.x - 2.5, pos.y - 1, pos.z - 3.3),
    max: new THREE.Vector3(pos.x + 2.5, pos.y + 0.2, pos.z + 3.3),
  };
  colliders.push(h.floor);
  // bordes sólidos para no caerse del avión por accidente (se sale con [E])
  h.walls = [];
  const wallDefs = [
    [5.2, 0.9, 0.3, pos.x, pos.y + 0.65, pos.z - 3.25],
    [5.2, 0.9, 0.3, pos.x, pos.y + 0.65, pos.z + 3.25],
    [0.3, 0.9, 6.8, pos.x - 2.45, pos.y + 0.65, pos.z],
    [0.3, 0.9, 6.8, pos.x + 2.45, pos.y + 0.65, pos.z],
  ];
  for (const [w, hh, d, x, y, z] of wallDefs) {
    const c = {
      min: new THREE.Vector3(x - w / 2, y - hh / 2, z - d / 2),
      max: new THREE.Vector3(x + w / 2, y + hh / 2, z + d / 2),
    };
    colliders.push(c);
    h.walls.push(c);
  }
  deployPlanes[key] = h;
  heliRotors.push(h);
}
buildDeployPlane('ffa', FFA_PLANE, 0xb3402f);
buildDeployPlane('blue', BLUE_PLANE, 0x2f5db3);
buildDeployPlane('red', RED_PLANE, 0xb3402f);

function setPlanesForMode() {
  for (const key of Object.keys(deployPlanes)) {
    const P = deployPlanes[key];
    const on = mode === 'teams' ? key !== 'ffa' : key === 'ffa';
    P.body.visible = on;
    const collidersToToggle = [P.floor, ...(P.walls ?? [])];
    for (const c of collidersToToggle) {
      const ci = colliders.indexOf(c);
      if (on && ci < 0) colliders.push(c);
      else if (!on && ci >= 0) colliders.splice(ci, 1);
    }
  }
}

// ---------- Helicopteros pilotables del pueblo ----------
const HELI_SEATS = [
  { x: -0.95, y: 1.35, z: -1.7, pilot: true },
  { x: 0.95, y: 1.35, z: -1.7 },
  { x: -0.95, y: 1.35, z: 0.9 },
  { x: 0.95, y: 1.35, z: 0.9 },
];
const flyHelis = [];
// Los únicos helicópteros del mapa son los 2 de combate en los helipuertos H (Team vs Team)

// ---------- Helipuertos H de combate (solo Team vs Team) ----------
const HELI_HP_MAX = 400;
const padObjs = [];

function syncHeliCollider(h) {
  const c = h.heliCol;
  if (!c) return;
  if (!h.alive) {
    c.min.set(0, -9999, 0);
    c.max.set(0, -9999, 0);
    return;
  }
  const p = h.body.position;
  const L = 8.4;
  const W = 3.2;
  const s = Math.abs(Math.sin(h.yaw));
  const co = Math.abs(Math.cos(h.yaw));
  const ex = s * L + co * W;
  const ez = co * L + s * W;
  c.min.set(p.x - ex, p.y - 0.2, p.z - ez);
  c.max.set(p.x + ex, p.y + 4.4, p.z + ez);
}

function makeHpBar() {
  const cnv = document.createElement('canvas');
  cnv.width = 256;
  cnv.height = 40;
  const tex = new THREE.CanvasTexture(cnv);
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  spr.scale.set(5, 0.78, 1);
  spr.renderOrder = 5;
  return { spr, cnv, tex };
}

function drawHpBar(bar, frac, colorCss) {
  const ctx = bar.cnv.getContext('2d');
  ctx.clearRect(0, 0, 256, 40);
  ctx.fillStyle = '#0b0f14d0';
  ctx.beginPath();
  ctx.roundRect(2, 2, 252, 36, 9);
  ctx.fill();
  ctx.strokeStyle = '#ffffff70';
  ctx.lineWidth = 3;
  ctx.stroke();
  const w = Math.max(0, Math.min(1, frac)) * 236;
  ctx.fillStyle = colorCss;
  ctx.beginPath();
  ctx.roundRect(10, 8, w, 24, 6);
  ctx.fill();
  bar.tex.needsUpdate = true;
}

function buildHelipad(lx, lz, id, colorBody, barColor) {
  const wx = TOWN_OFFSET.x + lx;
  const wz = TOWN_OFFSET.z + lz;
  const group = new THREE.Group();
  const padGeos = [];
  const markGeos = [];
  const postGeos = [];
  const addP = (arr, w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); arr.push(g); };
  const addC = (arr, r, h, x, y, z, seg = 8) => { const g = new THREE.CylinderGeometry(r, r, h, seg); g.translate(x, y, z); arr.push(g); };
  // plataforma + borde perimetral
  addP(padGeos, 16, 0.5, 16, 0, 0.25, 0);
  addP(padGeos, 17, 0.34, 0.7, 0, 0.17, -8.2);
  addP(padGeos, 17, 0.34, 0.7, 0, 0.17, 8.2);
  addP(padGeos, 0.7, 0.34, 17, -8.2, 0.17, 0);
  addP(padGeos, 0.7, 0.34, 17, 8.2, 0.17, 0);
  // banda de color del bando
  addP(padGeos, 13, 0.1, 1.1, 0, 0.55, -6.4);
  // marca H (3 barras blancas)
  addP(markGeos, 1.4, 0.09, 10, -2.7, 0.54, 0);
  addP(markGeos, 1.4, 0.09, 10, 2.7, 0.54, 0);
  addP(markGeos, 4, 0.09, 1.4, 0, 0.54, 0);
  // postes con focos en las 4 esquinas
  for (const [sx, sz] of [[-7.4, -7.4], [7.4, -7.4], [-7.4, 7.4], [7.4, 7.4]]) {
    addC(postGeos, 0.14, 1.2, sx, 0.9, sz);
    addColliderBox(new THREE.Vector3(wx + sx - 0.2, 0, wz + sz - 0.2), new THREE.Vector3(wx + sx + 0.2, 1.5, wz + sz + 0.2));
  }
  const padMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(padGeos, false), new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.9 }));
  const markMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(markGeos, false), new THREE.MeshStandardMaterial({ color: 0xf2f4f6, roughness: 0.7 }));
  const postMesh = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(postGeos, false), new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.6, metalness: 0.3 }));
  group.add(padMesh, markMesh, postMesh);
  const lampMat = new THREE.MeshStandardMaterial({ color: barColor, emissive: barColor, emissiveIntensity: 1.4 });
  const lampGeos = [];
  for (const [sx, sz] of [[-7.4, -7.4], [7.4, -7.4], [-7.4, 7.4], [7.4, 7.4]]) {
    const g = new THREE.SphereGeometry(0.22, 8, 6);
    g.translate(sx, 1.56, sz);
    lampGeos.push(g);
  }
  group.add(new THREE.Mesh(BufferGeometryUtils.mergeGeometries(lampGeos, false), lampMat));
  group.position.set(wx, 0, wz);
  scene.add(group);
  // collider de la plataforma
  addColliderBox(new THREE.Vector3(wx - 8.5, 0, wz - 8.5), new THREE.Vector3(wx + 8.5, 0.5, wz + 8.5));

  // helicóptero táctico de combate (destruible, disparable desde dentro)
  const h = makeHeli(scene, wx, 1.15, wz, colorBody);
  h.id = id;
  h.combat = true;
  h.team = lx < 0 ? 'blue' : 'red';
  h.barColor = barColor;
  h.maxHp = HELI_HP_MAX;
  h.hp = HELI_HP_MAX;
  h.alive = true;
  h.pad = { x: wx, y: 1.15, z: wz };
  h.baseYaw = lx < 0 ? Math.PI * 1.25 : Math.PI * 0.25;
  h.yaw = h.baseYaw;
  h.speed = 0;
  h.vy = 0;
  h.tilt = { pitch: 0, roll: 0 };
  h.engine = 0;
  h.seats = HELI_SEATS.map(() => null);
  h.body.rotation.y = h.yaw;
  const bar = makeHpBar();
  bar.spr.position.y = 5.2;
  h.body.add(bar.spr);
  drawHpBar(bar, 1, barColor);
  h.bar = bar;
  h.heliCol = { min: new THREE.Vector3(), max: new THREE.Vector3() };
  colliders.push(h.heliCol);
  syncHeliCollider(h);
  flyHelis.push(h);
  heliRotors.push(h);
  padObjs.push({ id, group, heli: h });
  return h;
}
buildHelipad(-55, -55, 'heli-pad-blue', 0x2f5db3, '#4d8bff');
buildHelipad(55, 55, 'heli-pad-red', 0xb3402f, '#ff5d3a');

function damageHeli(h, dmg) {
  if (!h.combat || !h.alive) return;
  h.hp -= dmg;
  drawHpBar(h.bar, h.hp / h.maxHp, h.barColor);
  if (h.hp <= 0) destroyHeli(h);
}

function explodeHeliVisual(pos) {
  sounds.playExplosion();
  spawnParticles(pos.clone(), 0xffa03a, 34, 10, 0.16, 0.8);
  spawnParticles(pos.clone(), 0x33383d, 20, 5, 0.25, 1.4);
  const flash = new THREE.PointLight(0xff8833, 40, 26);
  flash.position.copy(pos);
  scene.add(flash);
  setTimeout(() => scene.remove(flash), 140);
}

function destroyHeli(h) {
  if (!h.alive) return;
  h.alive = false;
  h.hp = 0;
  explodeHeliVisual(h.body.position);
  h.body.visible = false;
  h.respawnAt = performance.now() + 30000;
  if (player.heli === h) exitHeli();
  h.seats = h.seats.map(() => null);
  syncHeliCollider(h);
}

function updateCombatHelis(now) {
  const on = mode === 'teams';
  for (const p of padObjs) {
    const h = p.heli;
    p.group.visible = on;
    if (!on) {
      h.body.visible = false;
      h.heliCol.min.set(0, -9999, 0);
      h.heliCol.max.set(0, -9999, 0);
      continue;
    }
    if (!h.alive && now >= h.respawnAt) {
      h.alive = true;
      h.hp = h.maxHp;
      h.body.position.set(h.pad.x, h.pad.y, h.pad.z);
      h.yaw = h.baseYaw;
      h.speed = 0;
      h.vy = 0;
      h.tilt.pitch = 0;
      h.tilt.roll = 0;
      h.engine = 0;
      h.body.rotation.set(0, h.yaw, 0);
      h.seats = h.seats.map(() => null);
      drawHpBar(h.bar, 1, h.barColor);
      syncHeliCollider(h);
    }
    h.body.visible = h.alive;
    if (h.alive) syncHeliCollider(h);
    else {
      h.heliCol.min.set(0, -9999, 0);
      h.heliCol.max.set(0, -9999, 0);
    }
  }
}

function heliSeatOffset(h, seatIdx) {
  const st = HELI_SEATS[seatIdx] ?? HELI_SEATS[1];
  return new THREE.Vector3(st.x, st.y ?? 1.35, st.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), h.yaw);
}

function tryBoardHeli() {
  if (player.heli) return false;
  const p = playerRoot.position;
  let best = null;
  let bestD = 5;
  for (const h of flyHelis) {
    if (h.combat && !h.alive) continue;
    const d = Math.hypot(p.x - h.body.position.x, p.z - h.body.position.z) + Math.abs(p.y - h.body.position.y) * 0.4;
    if (d < bestD) { bestD = d; best = h; }
  }
  if (!best) return false;
  let seat = best.seats.findIndex((s) => s == null);
  if (seat < 0) {
    toast('🚁 Helicóptero lleno (4 asientos)');
    return true;
  }
  best.seats[seat] = 1;
  player.heli = best;
  player.heliSeat = seat;
  player.aiming = false;
  player.attackHeli = true;
  if (seat === 0) toast('🚁 ¡Piloto! W/S acelerar · A/D girar · Espacio subir · C bajar · F salir');
  else toast('🚁 Pasajero a bordo · sin disparar dentro · F para saltar');
  return true;
}

function exitHeli() {
  const h = player.heli;
  if (!h) return;
  if (player.heliSeat >= 0 && player.heliSeat < h.seats.length) h.seats[player.heliSeat] = null;
  player.heli = null;
  player.heliSeat = -1;
  const side = new THREE.Vector3(Math.cos(h.yaw), 0, -Math.sin(h.yaw)).multiplyScalar(5);
  playerRoot.position.copy(h.body.position).add(side).add(new THREE.Vector3(0, 0.8, 0));
  player.vel.set(h.speed * -Math.sin(h.yaw) * 0.4, -1, h.speed * -Math.cos(h.yaw) * 0.4);
  player.zone = 'town';
  if (ui.zone) ui.zone.textContent = 'Cayendo al Pueblo';
}

function heliBlockedAt(x, y, z) {
  const min = new THREE.Vector3(x - 3.2, y - 0.5, z - 8.4);
  const max = new THREE.Vector3(x + 3.2, y + 4.4, z + 8.4);
  for (const c of colliders) {
    if (flyHelis.some((fh) => fh.heliCol === c)) continue;
    if (c.max.y <= min.y || c.min.y >= max.y) continue;
    if (c.max.x <= min.x || c.min.x >= max.x) continue;
    if (c.max.z <= min.z || c.min.z >= max.z) continue;
    return true;
  }
  return false;
}

function updateHeliRiding(dt, now) {
  const h = player.heli;
  if (!h) return;
  // auto-desmonte: si el jugador quedó fuera del heli (cayó/saltó sin F), liberar el estado
  const pr = playerRoot.position;
  const outDist = Math.hypot(pr.x - h.body.position.x, pr.z - h.body.position.z);
  if (outDist > 7 || Math.abs(pr.y - h.body.position.y) > 6) {
    if (player.heliSeat >= 0 && player.heliSeat < h.seats.length) h.seats[player.heliSeat] = null;
    player.heli = null;
    player.heliSeat = -1;
    player.zone = 'town';
    if (ui.zone) ui.zone.textContent = 'Cayendo al Pueblo';
    return;
  }
  const pilot = player.heliSeat === 0;
  if (pilot) {
    const fwd = (keys.has('keyw') ? 1 : 0) - (keys.has('keys') ? 1 : 0);
    const turn = (keys.has('keya') ? 1 : 0) - (keys.has('keyd') ? 1 : 0);
    h.yaw += turn * 1.3 * dt;
    if (fwd > 0) {
      // steering con el ratón: el morro persigue la mirada mientras avanzas
      let mdy = vision.vision.yaw - h.yaw;
      while (mdy > Math.PI) mdy -= Math.PI * 2;
      while (mdy < -Math.PI) mdy += Math.PI * 2;
      h.yaw += THREE.MathUtils.clamp(mdy, -1.1 * dt, 1.1 * dt);
    }
    h.speed += (fwd * 24 - h.speed) * Math.min(1, dt * 1.4);
    let targetVy = 0;
    if (keys.has('space')) targetVy = 9;
    else if (keys.has('keyc') || keys.has('controlleft')) targetVy = -8;
    h.vy += (targetVy - h.vy) * Math.min(1, dt * 3);
    const fx = -Math.sin(h.yaw);
    const fz = -Math.cos(h.yaw);
    const nx = h.body.position.x + fx * h.speed * dt;
    const nz = h.body.position.z + fz * h.speed * dt;
    if (heliBlockedAt(nx, h.body.position.y, nz)) {
      if (Math.abs(h.speed) > 8) damageHeli(h, Math.abs(h.speed) * 1.2);
      h.speed *= -0.25;
    } else {
      h.body.position.x = nx;
      h.body.position.z = nz;
    }
    h.body.position.y = THREE.MathUtils.clamp(h.body.position.y + h.vy * dt, 0.9, 150);
    h.body.position.x = THREE.MathUtils.clamp(h.body.position.x, TOWN_OFFSET.x - 95, TOWN_OFFSET.x + 95);
    h.body.position.z = THREE.MathUtils.clamp(h.body.position.z, TOWN_OFFSET.z - 95, TOWN_OFFSET.z + 95);
    h.tilt.pitch = THREE.MathUtils.lerp(h.tilt.pitch, (-h.speed / 24) * 0.2, Math.min(1, dt * 3));
    h.tilt.roll = THREE.MathUtils.lerp(h.tilt.roll, turn * 0.16, Math.min(1, dt * 3));
    h.body.rotation.set(h.tilt.pitch, h.yaw, h.tilt.roll, 'YXZ');
    h.engine = 1;
  } else {
    h.engine = Math.max(h.engine, 0.5);
  }
  playerRoot.position.copy(h.body.position).add(heliSeatOffset(h, player.heliSeat));
  player.vel.set(0, 0, 0);
  player.grounded = false;
  player.parachuteOpen = false;
  if (ui.zone) ui.zone.textContent = pilot ? '🚁 Pilotando helicóptero' : '🚁 Pasajero';
}

const lookLabels = [];

function makeLabelSprite(text, colorCss) {
  const cnv = document.createElement('canvas');
  cnv.width = 512;
  cnv.height = 128;
  const ctx = cnv.getContext('2d');
  ctx.fillStyle = '#111827e0';
  ctx.roundRect(6, 6, 500, 116, 26);
  ctx.fill();
  ctx.strokeStyle = colorCss;
  ctx.lineWidth = 8;
  ctx.roundRect(6, 6, 500, 116, 26);
  ctx.stroke();
  ctx.fillStyle = colorCss;
  ctx.font = 'bold 72px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 68);
  const tex = new THREE.CanvasTexture(cnv);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.92, depthWrite: false }));
  // Letreros compactos: informan sin tapar la vista al apuntar
  sprite.scale.set(3.2, 0.8, 1);
  return sprite;
}

const LOBBY_SHOPS = [
  { x: -50, z: 7.5, color: 0xb3402f, sign: 'ARMAS', label: '🔫 Tienda de Armas [F]', kind: 'weapons' },
  { x: -36, z: 8.5, color: 0x3d6bd6, sign: 'EQUIPAMIENTO', label: '🎒 Tienda de Equipamiento [F]', kind: 'gear' },
  { x: -23.5, z: 7.5, color: 0x3da66b, sign: 'MEJORAS', label: '⚙️ Tienda de Mejoras [F]', kind: 'perks' },
];

function buildLobby() {
  solid(40, 1, 26, 0x9aa2ad, -38, LOBBY_Y - 0.5, 0);
  solid(40, 0.35, 0.5, 0xd7dce3, -38, LOBBY_Y + 0.1, -12.9);
  solid(40, 0.35, 0.5, 0xd7dce3, -38, LOBBY_Y + 0.1, 12.9);
  solid(0.5, 0.35, 26, 0xd7dce3, -57.9, LOBBY_Y + 0.1, 0);
  solid(0.5, 0.35, 26, 0xd7dce3, -18.1, LOBBY_Y + 0.1, 0);

  const markers = [
    { name: 'NORTE', x: -38, z: -10.5, color: 0xe23b3b, css: '#ff7b7b' },
    { name: 'SUR', x: -38, z: 10.5, color: 0x3d6bd6, css: '#7fb2ff' },
    { name: 'ESTE', x: -21, z: 0, color: 0x3da66b, css: '#7fe0a8' },
    { name: 'OESTE', x: -55, z: 0, color: 0xf3c53d, css: '#ffd24b' },
  ];
  for (const m of markers) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.6, 0.6), new THREE.MeshStandardMaterial({ color: m.color, roughness: 0.5 }));
    post.position.set(m.x, LOBBY_Y + 1.3, m.z);
    scene.add(post);
    addColliderBox(new THREE.Vector3(m.x - 0.4, LOBBY_Y, m.z - 0.4), new THREE.Vector3(m.x + 0.4, LOBBY_Y + 2.6, m.z + 0.4));
    const label = makeLabelSprite(m.name, m.css);
    label.position.set(m.x, LOBBY_Y + 2.65, m.z);
    scene.add(label);
    lookLabels.push({ name: m.name, x: m.x, z: m.z });
  }

  for (const [rx, rz, rw, rd] of [[-38, -12.7, 40, 0.5], [-38, 12.7, 40, 0.5], [-57.7, 0, 0.5, 26], [-18.3, 0, 0.5, 26]]) {
    solid(rw, 1.05, rd, 0x3a4552, rx, LOBBY_Y + 0.52, rz);
    const capColor = 0xf3c53d;
    const capW = rw === 0.5 ? 0.7 : rw;
    const capD = rd === 0.5 ? 0.7 : rd;
    solid(capW, 0.16, capD, capColor, rx, LOBBY_Y + 1.12, rz, { collide: false });
  }

  const crateSpots = [
    [-46, -6, 1.6, 0x8a6b3f], [-44.2, -6.4, 1.1, 0x9a7a4a], [-45.3, -4.9, 0.8, 0x7a5c33],
    [-30, 7, 1.8, 0x8a6b3f], [-27.9, 7.4, 1.2, 0x9a7a4a],
    [-33, -6, 1.4, 0x8a6b3f], [-50, 6, 1.5, 0x8a6b3f], [-25, -3, 1.1, 0x9a7a4a],
  ];
  for (const [cx, cz, size, color] of crateSpots) {
    solid(size, size, size, color, cx, LOBBY_Y + size / 2, cz);
  }

  const tower = new THREE.Mesh(new THREE.BoxGeometry(1.4, 6.5, 1.4), new THREE.MeshStandardMaterial({ color: 0x4a5568, roughness: 0.6 }));
  tower.position.set(-38, LOBBY_Y + 3.25, -4.5);
  scene.add(tower);
  addColliderBox(new THREE.Vector3(-38.7, LOBBY_Y, -5.2), new THREE.Vector3(-37.3, LOBBY_Y + 6.5, -3.8));

  for (const st of LOBBY_SHOPS) {
    const woodB = makePieceBuilder();
    const darkB = makePieceBuilder();
    const accentB = makePieceBuilder();
    woodB.add(3, 0.14, 1.2, st.x, LOBBY_Y + 1.02, st.z);
    darkB.add(3, 0.95, 0.1, st.x, LOBBY_Y + 0.5, st.z + 0.55);
    for (const sx of [-1.32, 1.32]) for (const sz of [-0.45, 0.45]) darkB.add(0.12, 0.95, 0.12, st.x + sx, LOBBY_Y + 0.48, st.z + sz);
    for (const sx of [-1.42, 1.42]) woodB.add(0.12, 2.3, 0.34, st.x + sx, LOBBY_Y + 1.15, st.z + 0.85);
    for (const sy of [0.62, 1.2, 1.78]) woodB.add(2.85, 0.09, 0.34, st.x, LOBBY_Y + sy, st.z + 0.85);
    for (let i = 0; i < 6; i++) accentB.add(0.36, 0.26, 0.24, st.x - 0.95 + (i % 3) * 0.95, LOBBY_Y + [0.8, 1.38][Math.floor(i / 3)], st.z + 0.85);
    for (const sx of [-1.5, 1.5]) darkB.add(0.1, 2.7, 0.1, st.x + sx, LOBBY_Y + 1.35, st.z + 0.92);
    for (let i = 0; i < 4; i++) (i % 2 ? accentB : woodB).add(0.8, 0.1, 1.75, st.x - 1.2 + i * 0.8, LOBBY_Y + 2.8, st.z + 0.25, 0, 0.1);
    woodB.add(0.8, 0.6, 0.8, st.x + 2.15, LOBBY_Y + 0.3, st.z - 0.4);
    woodB.add(0.6, 0.45, 0.6, st.x + 2.15, LOBBY_Y + 0.83, st.z - 0.4);
    darkB.add(0.08, 1.6, 0.08, st.x - 2.1, LOBBY_Y + 0.8, st.z + 0.92);
    darkB.add(0.5, 0.08, 0.08, st.x - 1.88, LOBBY_Y + 1.58, st.z + 0.92);
    addColliderBox(new THREE.Vector3(st.x - 1.6, LOBBY_Y, st.z - 0.7), new THREE.Vector3(st.x + 1.6, LOBBY_Y + 1.1, st.z + 1.1));
    woodB.flush(0x7a5c33);
    darkB.flush(0x2c3138, { metalness: 0.3 });
    accentB.flush(st.color);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffe08a, emissiveIntensity: 1.8 }));
    lamp.position.set(st.x - 1.88, LOBBY_Y + 1.42, st.z + 0.92);
    scene.add(lamp);
    const sign = makeLabelSprite(st.sign + ' [F]', '#ffd24b');
    sign.position.set(st.x, LOBBY_Y + 2.65, st.z);
    scene.add(sign);
  }
}

const doorObjs = [];

function makeDoor(x, z, rotY, color = 0x513a26) {
  const pivot = new THREE.Group();
  pivot.position.set(x, 0, z);
  pivot.rotation.y = rotY;
  const panel = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.2, 0.12), new THREE.MeshStandardMaterial({ color, roughness: 0.8 }));
  panel.position.set(0.65, 1.1, 0);
  pivot.add(panel);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshStandardMaterial({ color: 0xd8b04a, metalness: 0.7, roughness: 0.3 }));
  knob.position.set(1.08, 1.1, 0.1);
  pivot.add(knob);
  scene.add(pivot);
  pivot.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(pivot);
  const col = { min: box.min.clone(), max: box.max.clone() };
  colliders.push(col);
  doorObjs.push({ pivot, baseRotY: rotY, open: false, target: null, col, closedMin: box.min.clone(), closedMax: box.max.clone() });
}

function toggleDoor() {
  const p = playerRoot.position;
  let best = null;
  let bestD = 2.8;
  for (const d of doorObjs) {
    const dist = Math.hypot(p.x - d.wx, p.z - d.wz);
    if (dist < bestD) { bestD = dist; best = d; }
  }
  if (!best) return;
  best.open = !best.open;
  best.target = best.open ? best.baseRotY + 1.9 : best.baseRotY;
  const ci = colliders.indexOf(best.col);
  if (best.open) {
    if (ci >= 0) colliders.splice(ci, 1);
  } else if (ci < 0) {
    best.col.min.copy(best.closedMin);
    best.col.max.copy(best.closedMax);
    colliders.push(best.col);
  }
  try { sounds.playReloadClick('bolt'); } catch (err) { console.warn('[doors]', err); }
}

function updateDoors(dt) {
  for (const d of doorObjs) {
    if (d.target == null) continue;
    const next = d.pivot.rotation.y + (d.target - d.pivot.rotation.y) * Math.min(1, dt * 6);
    if (Math.abs(d.target - next) < 0.015) {
      d.pivot.rotation.y = d.target;
      d.target = null;
    } else {
      d.pivot.rotation.y = next;
    }
  }
}

function buildHouse(hx, hz, doorEast, color, sealed = false) {
  const wx = doorEast ? hx + 6.85 : hx - 6.85;
  const ox = doorEast ? hx - 6.85 : hx + 6.85;
  const wall = [];
  const trim = [];
  const wood = [];
  const roof = [];
  const glass = [];
  const addB = (arr, w, h, d, px, py, pz, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rz) g.rotateZ(rz); g.translate(px, py, pz); arr.push(g); };

  if (sealed) {
    addB(wall, 0.3, 3, 10, wx, 1.5, hz);
    addPieceCollider(0.3, 3, 10, wx, 1.5, hz);
    for (let i = 0; i < 3; i++) {
      addB(wood, 2.2, 0.28, 0.14, wx, 0.75 + i * 0.75, hz - 0.24, 0.14 * (i - 1));
      addB(wood, 2.2, 0.28, 0.14, wx, 0.7 + i * 0.75, hz + 0.24, -0.12 * (i - 1));
    }
    for (let i = 0; i < 4; i++) {
      const [bx2, bz2] = [[-5.2, 1], [5.2, 1], [-5.2, -1], [5.2, -1]][i];
      addB(wood, 2.1, 0.26, 0.12, ox, 1.6, hz + bz2 * 3.1, 0.1 * (i - 1.5));
    }
  } else {
    addB(wall, 0.3, 3, 4.25, wx, 1.5, hz - 2.875);
    addPieceCollider(0.3, 3, 4.25, wx, 1.5, hz - 2.875);
    addB(wall, 0.3, 3, 4.25, wx, 1.5, hz + 2.875);
    addPieceCollider(0.3, 3, 4.25, wx, 1.5, hz + 2.875);
    addB(wall, 0.3, 0.8, 1.5, wx, 2.6, hz);
    addPieceCollider(0.3, 0.8, 1.5, wx, 2.6, hz);
    // Marco de puerta real: jambas + dintel en el hueco de entrada
    addB(trim, 0.46, 0.2, 1.92, wx, 2.28, hz);
    addB(trim, 0.46, 2.34, 0.2, wx, 1.15, hz - 0.85);
    addB(trim, 0.46, 2.34, 0.2, wx, 1.15, hz + 0.85);
  }
  addB(wall, 0.3, 1.0, 10, ox, 0.5, hz);
  addPieceCollider(0.3, 1.0, 10, ox, 0.5, hz);
  addB(wall, 0.3, 0.8, 10, ox, 2.6, hz);
  addPieceCollider(0.3, 0.8, 10, ox, 2.6, hz);
  addB(wall, 0.3, 1.2, 4.1, ox, 1.6, hz - 2.95);
  addPieceCollider(0.3, 1.2, 4.1, ox, 1.6, hz - 2.95);
  addB(wall, 0.3, 1.2, 4.1, ox, 1.6, hz + 2.95);
  addPieceCollider(0.3, 1.2, 4.1, ox, 1.6, hz + 2.95);
  addB(trim, 0.38, 0.12, 1.9, ox, 1.02, hz);
  addB(trim, 0.38, 0.12, 1.9, ox, 2.18, hz);
  addB(trim, 0.38, 1.28, 0.12, ox, 1.6, hz - 0.95);
  addB(trim, 0.38, 1.28, 0.12, ox, 1.6, hz + 0.95);
  // Ventana real del muro opuesto: vidrio + cruz de montantes + alfeizar
  addB(glass, 0.06, 1.14, 1.7, ox, 1.6, hz);
  addB(trim, 0.1, 1.24, 0.1, ox, 1.6, hz);
  addB(trim, 0.1, 0.1, 1.7, ox, 1.6, hz);
  addB(trim, 0.5, 0.1, 2.0, ox + (doorEast ? -0.12 : 0.12), 0.97, hz);
  for (const s of [-1, 1]) {
    addB(wall, 13.4, 1.0, 0.3, hx, 0.5, hz + s * 4.85);
    addPieceCollider(13.4, 1.0, 0.3, hx, 0.5, hz + s * 4.85);
    addB(wall, 13.4, 0.8, 0.3, hx, 2.6, hz + s * 4.85);
    addPieceCollider(13.4, 0.8, 0.3, hx, 2.6, hz + s * 4.85);
    addB(wall, 5.8, 1.2, 0.3, hx - 3.8, 1.6, hz + s * 4.85);
    addPieceCollider(5.8, 1.2, 0.3, hx - 3.8, 1.6, hz + s * 4.85);
    addB(wall, 5.8, 1.2, 0.3, hx + 3.8, 1.6, hz + s * 4.85);
    addPieceCollider(5.8, 1.2, 0.3, hx + 3.8, 1.6, hz + s * 4.85);
    addB(trim, 1.9, 0.12, 0.38, hx, 1.02, hz + s * 4.85);
    addB(trim, 1.9, 0.12, 0.38, hx, 2.18, hz + s * 4.85);
    addB(trim, 0.12, 1.28, 0.38, hx - 0.95, 1.6, hz + s * 4.85);
    addB(trim, 0.12, 1.28, 0.38, hx + 0.95, 1.6, hz + s * 4.85);
    // Ventanas laterales reales: vidrio + cruz + alfeizar
    addB(glass, 1.7, 1.14, 0.06, hx, 1.6, hz + s * 4.85);
    addB(trim, 0.1, 1.24, 0.1, hx, 1.6, hz + s * 4.85);
    addB(trim, 1.7, 0.1, 0.1, hx, 1.6, hz + s * 4.85);
    addB(trim, 2.0, 0.1, 0.5, hx, 0.97, hz + s * (4.85 + (s === 1 ? 0.12 : -0.12)));
  }
  scene.add(new THREE.Mesh(BufferGeometryUtils.mergeGeometries(wall, false), new THREE.MeshStandardMaterial({ color, roughness: 0.85 })));
  scene.add(new THREE.Mesh(BufferGeometryUtils.mergeGeometries(trim, false), new THREE.MeshStandardMaterial({ color: 0x6b5233, roughness: 0.8 })));
  if (glass.length) {
    scene.add(new THREE.Mesh(BufferGeometryUtils.mergeGeometries(glass, false), new THREE.MeshStandardMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.32, roughness: 0.12, metalness: 0.35 })));
  }

  if (sealed) {
    addB(roof, 14, 0.25, 10, hx, 3.125, hz);
    addPieceCollider(14, 0.25, 10, hx, 3.125, hz);
    addB(roof, 1.2, 0.7, 1.2, hx - 3, 3.6, hz - 2);
    addB(roof, 1.2, 0.7, 1.2, hx + 3, 3.6, hz + 2);
    addB(roof, 0.9, 1.4, 0.9, hx + 4, 3.9, hz - 3);
  } else {
    addB(roof, 8.2, 0.25, 10, hx - 2.9, 3.125, hz);
    addPieceCollider(8.2, 0.25, 10, hx - 2.9, 3.125, hz);
    addB(roof, 2.3, 0.25, 10, hx + 5.85, 3.125, hz);
    addPieceCollider(2.3, 0.25, 10, hx + 5.85, 3.125, hz);
    addB(roof, 3.5, 0.25, 0.3, hx + 2.95, 3.125, hz - 4.85);
    addPieceCollider(3.5, 0.25, 0.3, hx + 2.95, 3.125, hz - 4.85);
    addB(roof, 3.5, 0.25, 8.2, hx + 2.95, 3.125, hz + 0.9);
    addPieceCollider(3.5, 0.25, 8.2, hx + 2.95, 3.125, hz + 0.9);
    const steps = [];
    for (let i = 0; i < 8; i++) {
      const sh = 0.35 * (i + 1);
      addB(steps, 0.6, sh, 1.3, hx + 6.0 - i * 0.6, sh / 2, hz - 4.0);
      addPieceCollider(0.6, sh, 1.3, hx + 6.0 - i * 0.6, sh / 2, hz - 4.0);
    }
    scene.add(new THREE.Mesh(BufferGeometryUtils.mergeGeometries(steps, false), new THREE.MeshStandardMaterial({ color: 0x8f8578, roughness: 0.9 })));
    // --- interior amueblado: mesa, sillas, estanteria, cama, cajas ---
    addB(wood, 1.7, 0.1, 0.95, hx - 2, 0.78, hz + 1.2);
    for (const [lx, lz] of [[-0.72, -0.36], [0.72, -0.36], [-0.72, 0.36], [0.72, 0.36]]) addB(wood, 0.1, 0.72, 0.1, hx - 2 + lx, 0.37, hz + 1.2 + lz);
    addPieceCollider(1.7, 1.0, 0.95, hx - 2, 0.5, hz + 1.2);
    for (const cx of [-3.5, -0.6]) {
      addB(wood, 0.48, 0.07, 0.48, hx + cx, 0.47, hz + 1.2);
      addB(wood, 0.48, 0.58, 0.08, hx + cx, 0.76, hz + 1.43);
      addB(wood, 0.44, 0.42, 0.4, hx + cx, 0.24, hz + 1.2);
    }
    addB(wood, 1.6, 0.09, 0.42, hx + 4.5, 0.6, hz + 4.4);
    addB(wood, 1.6, 0.09, 0.42, hx + 4.5, 1.2, hz + 4.4);
    addB(wood, 1.6, 0.09, 0.42, hx + 4.5, 1.8, hz + 4.4);
    for (const sx2 of [-0.78, 0.78]) addB(wood, 0.09, 2.0, 0.42, hx + 4.5 + sx2, 1.0, hz + 4.4);
    addPieceCollider(1.7, 2.0, 0.46, hx + 4.5, 1.0, hz + 4.4);
    for (let i = 0; i < 4; i++) addB(wood, 0.34, 0.26, 0.3, hx + 3.95 + (i % 2) * 1.1, [0.79, 1.39][Math.floor(i / 2)], hz + 4.4);
    addB(wood, 2.1, 0.42, 1.15, hx - 4.5, 0.21, hz - 3.6);
    addPieceCollider(2.1, 0.6, 1.15, hx - 4.5, 0.3, hz - 3.6);
    addB(wood, 2.0, 0.2, 1.05, hx - 4.5, 0.52, hz - 3.6);
    addB(trim, 0.55, 0.14, 0.85, hx - 5.2, 0.68, hz - 3.6);
    addB(wood, 0.85, 0.6, 0.85, hx + 1.5, 0.3, hz + 3.4);
    addPieceCollider(0.85, 0.6, 0.85, hx + 1.5, 0.3, hz + 3.4);
    addB(wood, 0.65, 0.5, 0.65, hx + 1.5, 0.85, hz + 3.4);
    addB(wood, 0.75, 0.55, 0.75, hx + 2.6, 0.28, hz + 3.2);
    addPieceCollider(0.75, 0.55, 0.75, hx + 2.6, 0.28, hz + 3.2);
    addB(trim, 0.06, 0.5, 0.06, hx - 1, 2.75, hz + 0.5);
  }
  addB(roof, 0.25, 0.5, 10, hx - 6.875, 3.5, hz);
  addPieceCollider(0.25, 0.5, 10, hx - 6.875, 3.5, hz);
  addB(roof, 0.25, 0.5, 10, hx + 6.875, 3.5, hz);
  addPieceCollider(0.25, 0.5, 10, hx + 6.875, 3.5, hz);
  addB(roof, 14, 0.5, 0.25, hx, 3.5, hz - 4.875);
  addPieceCollider(14, 0.5, 0.25, hx, 3.5, hz - 4.875);
  addB(roof, 14, 0.5, 0.25, hx, 3.5, hz + 4.875);
  addPieceCollider(14, 0.5, 0.25, hx, 3.5, hz + 4.875);
  scene.add(new THREE.Mesh(BufferGeometryUtils.mergeGeometries(roof, false), new THREE.MeshStandardMaterial({ color: 0x8a3b2e, roughness: 0.85 })));
  scene.add(new THREE.Mesh(BufferGeometryUtils.mergeGeometries(wood, false), new THREE.MeshStandardMaterial({ color: 0x7a5c33, roughness: 0.85 })));
  if (!sealed) makeDoor(wx, hz - 0.75, -Math.PI / 2);
}

function sidewalkFrame(cx, cz, w, d) {
  const mat = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.9 });
  const strips = [
    [w, 2, cx, cz - d / 2 + 1],
    [w, 2, cx, cz + d / 2 - 1],
    [2, d - 4, cx - w / 2 + 1, cz],
    [2, d - 4, cx + w / 2 - 1, cz],
  ];
  for (const [sw, sd, sx, sz] of strips) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.14, sd), mat);
    m.position.set(sx, 0.07, sz);
    scene.add(m);
    addColliderMesh(m);
  }
}

function solidBuilding(bx, bz, w, h, d, color) {
  const body = makePieceBuilder();
  const detail = makePieceBuilder();
  body.add(w, h, d, bx, h / 2, bz);
  addPieceCollider(w, h, d, bx, h / 2, bz);
  body.add(w * 0.92, 0.5, d * 0.92, bx, h + 0.25, bz);
  for (const [rx, rz, rw, rd] of [[0, -d / 2, w, 0.3], [0, d / 2, w, 0.3], [-w / 2, 0, 0.3, d], [w / 2, 0, 0.3, d]]) {
    detail.add(rw, 0.35, rd, bx + rx, h + 0.62, bz + rz);
  }
  detail.add(1.4, 2.3, 0.16, bx, 1.15, bz + d / 2 + 0.06);
  detail.add(1.9, 0.16, 0.9, bx, 0.08, bz + d / 2 + 0.55);
  detail.add(1.9, 0.1, 1.2, bx, 1.5, bz - d / 2 - 0.3);
  for (let f = 1; f * 2.6 < h - 1; f++) {
    const fy = f * 2.6;
    for (const wxo of [-w * 0.28, w * 0.28]) {
      detail.add(1.3, 1.2, 0.12, bx + wxo, fy, bz + d / 2 + 0.07);
      detail.add(1.3, 1.2, 0.12, bx + wxo, fy, bz - d / 2 - 0.07);
      detail.add(1.44, 0.1, 1.3, bx + wxo, fy - 0.62, bz + d / 2 + 0.07);
      detail.add(1.44, 0.1, 1.3, bx + wxo, fy + 0.62, bz + d / 2 + 0.07);
      detail.add(0.12, 1.2, 1.3, bx + w / 2 + 0.07, fy, bz);
      detail.add(0.12, 1.2, 1.3, bx - w / 2 - 0.07, fy, bz);
    }
  }
  detail.add(1.0, 0.7, 0.9, bx - w * 0.3, h + 0.85, bz - d * 0.2);
  detail.add(0.8, 0.6, 0.8, bx + w * 0.25, h + 0.8, bz + d * 0.25);
  body.addCyl(0.14, 0.14, h * 0.8, bx - w / 2 - 0.22, h * 0.4, bz - d / 4, 8);
  body.addCyl(0.12, 0.12, h * 0.6, bx + w / 2 + 0.2, h * 0.3, bz + d / 4, 8);
  body.flush(color);
  detail.flush(0x3a4552);
}

// Edificio enorme de varios pisos: escaleras interiores, pasillos y azotea
function buildTower(cx, cz) {
  const W = 24, D = 24, FLOOR_H = 3.6, FLOORS = 3;
  const x0 = cx - W / 2, x1 = cx + W / 2, z0 = cz - D / 2, z1 = cz + D / 2;
  const sx0 = x0 + 0.3, sx1 = sx0 + 3.2;      // hueco de escalera en x
  const sz1 = z1 - 0.3, sz0 = sz1 - 6.9;      // hueco de escalera en z
  const wallColor = 0x9c8f80;
  const slabColor = 0x6f6a63;
  const stepColor = 0x8f8578;

  // Losas de los pisos (la ultima es la base de la azotea) con hueco de escalera
  const slabBox = (wx0, wz0, wx1, wz1, yTop) => {
    solid(wx1 - wx0, 0.25, wz1 - wz0, slabColor, (wx0 + wx1) / 2, yTop - 0.125, (wz0 + wz1) / 2);
  };
  for (let f = 1; f <= FLOORS; f++) {
    const yTop = f * FLOOR_H;
    slabBox(x0, z0, x1, sz0, yTop);
    slabBox(sx1, sz0, x1, z1, yTop);
    // Marco del hueco de escalera (borde bien definido en cada losa)
    solid(0.12, 0.07, (sz1 - sz0) + 0.24, 0x5d564c, sx0 - 0.06, yTop + 0.035, (sz0 + sz1) / 2, { collide: false });
    solid(0.12, 0.07, (sz1 - sz0) + 0.24, 0x5d564c, sx1 + 0.06, yTop + 0.035, (sz0 + sz1) / 2, { collide: false });
    solid((sx1 - sx0) + 0.24, 0.07, 0.12, 0x5d564c, (sx0 + sx1) / 2, yTop + 0.035, sz0 - 0.06, { collide: false });
    solid((sx1 - sx0) + 0.24, 0.07, 0.12, 0x5d564c, (sx0 + sx1) / 2, yTop + 0.035, sz1 + 0.06, { collide: false });
  }

  // Muros perimetrales por piso: banda baja + banda alta + pilares (ventanas)
  for (let f = 0; f < FLOORS; f++) {
    const yb = f * FLOOR_H;
    for (let side = 0; side < 4; side++) {
      const northSide = side === 0, southSide = side === 1, westSide = side === 2;
      const along = northSide || southSide ? W : D;
      const seg = (a0, a1, y0, y1) => {
        const w = a1 - a0;
        if (w <= 0.05 || y1 - y0 <= 0.05) return;
        const mid = (a0 + a1) / 2;
        const hh = y1 - y0;
        if (northSide) solid(w, hh, 0.3, wallColor, x0 + mid, y0 + hh / 2, z0);
        else if (southSide) solid(w, hh, 0.3, wallColor, x0 + mid, y0 + hh / 2, z1);
        else if (westSide) solid(0.3, hh, w, wallColor, x0, y0 + hh / 2, z0 + mid);
        else solid(0.3, hh, w, wallColor, x1, y0 + hh / 2, z0 + mid);
      };
      // puerta solo en el lado oeste de la planta baja (hueco de 2.4 en el centro)
      let gaps = westSide && f === 0 ? [[along / 2 - 1.2, along / 2 + 1.2]] : [];
      let segs = [[0, along]];
      for (const [g0, g1] of gaps) {
        const next = [];
        for (const [a0, a1] of segs) {
          if (g1 <= a0 || g0 >= a1) { next.push([a0, a1]); continue; }
          if (g0 > a0) next.push([a0, g0]);
          if (g1 < a1) next.push([g1, a1]);
        }
        segs = next;
      }
      for (const [a0, a1] of segs) seg(a0, a1, yb, yb + 1.0);
      seg(0, along, yb + 2.4, yb + FLOOR_H);
      for (let p = -9; p <= 9; p += 4.5) {
        const p0 = along / 2 + p - 0.3, p1 = along / 2 + p + 0.3;
        if (gaps.some(([g0, g1]) => p1 > g0 && p0 < g1)) continue;
        seg(p0, p1, yb + 1.0, yb + 2.4);
      }
      // Antepechos + dinteles continuos: ventanas con marco real
      const band = (isNS) => {
        if (northSide) { solid(W, 0.14, 0.62, 0x7a6a55, cx, yb + 1.0, z0 - 0.16, { collide: false }); solid(W, 0.14, 0.62, 0x7a6a55, cx, yb + 2.4, z0 - 0.16, { collide: false }); }
        else if (southSide) { solid(W, 0.14, 0.62, 0x7a6a55, cx, yb + 1.0, z1 + 0.16, { collide: false }); solid(W, 0.14, 0.62, 0x7a6a55, cx, yb + 2.4, z1 + 0.16, { collide: false }); }
        else if (westSide) { if (f === 0) return; solid(0.62, 0.14, D, 0x7a6a55, x0 - 0.16, yb + 1.0, cz, { collide: false }); solid(0.62, 0.14, D, 0x7a6a55, x0 - 0.16, yb + 2.4, cz, { collide: false }); }
        else { solid(0.62, 0.14, D, 0x7a6a55, x1 + 0.16, yb + 1.0, cz, { collide: false }); solid(0.62, 0.14, D, 0x7a6a55, x1 + 0.16, yb + 2.4, cz, { collide: false }); }
      };
      band();
    }
    // muro divisorio interior con paso central (pasillos por piso)
    solid(0.3, 2.6, D / 2 - 2.4, wallColor, cx, yb + 1.3, z0 + (D / 2 - 2.4) / 2);
    solid(0.3, 2.6, D / 2 - 2.4, wallColor, cx, yb + 1.3, z1 - (D / 2 - 2.4) / 2);
  }

  // Puerta real en el acceso oeste de la planta baja: jambas + dintel
  solid(0.46, 2.7, 0.22, 0x6b5233, x0 + 0.15, 1.35, cz - 1.32);
  solid(0.46, 2.7, 0.22, 0x6b5233, x0 + 0.15, 1.35, cz + 1.32);
  solid(0.46, 0.22, 2.9, 0x6b5233, x0 + 0.15, 2.62, cz);

  // Escalera: 12 peldaños por tramo directo de piso a piso dentro del hueco
  for (let f = 0; f < FLOORS; f++) {
    const yb = f * FLOOR_H;
    for (let i = 0; i < 12; i++) {
      const h = 0.3 * (i + 1);
      solid(sx1 - sx0, h, 0.55, stepColor, (sx0 + sx1) / 2, yb + h / 2, sz1 - 0.275 - i * 0.55);
    }
    // Barandas de la escalera siguiendo la pendiente (a 0.9 sobre los peldaños)
    for (const rx of [sx0 - 0.1, sx1 + 0.1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 6.95), new THREE.MeshStandardMaterial({ color: 0x5d564c, roughness: 0.7 }));
      rail.position.set(rx, yb + 2.85, sz1 - 3.3);
      rail.rotation.x = 0.499;
      scene.add(rail);
    }
    for (const rz2 of [sz1 - 0.6, sz1 - 3.3, sz1 - 6.0]) {
      for (const rx of [sx0 - 0.1, sx1 + 0.1]) {
        const t = THREE.MathUtils.clamp((sz1 - 0.275 - rz2) / 5.5, 0, 1);
        // los postes nunca atraviesan la losa del piso de arriba
        const ph = Math.min(0.3 + t * 3.3 + 0.9, FLOOR_H);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, ph, 0.06), new THREE.MeshStandardMaterial({ color: 0x5d564c, roughness: 0.7 }));
        post.position.set(rx, yb + ph / 2, rz2);
        scene.add(post);
      }
    }
  }

  // Azotea: pretil perimetral para francotiradores + barandales del hueco
  const roofY = FLOORS * FLOOR_H;
  solid(0.3, 0.9, D, wallColor, x0 + 0.15, roofY + 0.45, cz);
  solid(0.3, 0.9, D, wallColor, x1 - 0.15, roofY + 0.45, cz);
  solid(W, 0.9, 0.3, wallColor, cx, roofY + 0.45, z0 + 0.15);
  solid(W, 0.9, 0.3, wallColor, cx, roofY + 0.45, z1 - 0.15);
  solid(0.15, 0.9, sz1 - sz0, 0x5d564c, sx0 + 0.075, roofY + 0.45, (sz0 + sz1) / 2);
  solid(sx1 - sx0, 0.9, 0.15, 0x5d564c, (sx0 + sx1) / 2, roofY + 0.45, sz1 - 0.075);
}

function buildTown() {
  const ground = new THREE.Mesh(new THREE.BoxGeometry(200, 1, 200), new THREE.MeshStandardMaterial({ color: 0x6f7d54, roughness: 0.95 }));
  ground.position.set(0, -0.5, 0);
  scene.add(ground);
  addColliderBox(new THREE.Vector3(-100, -2, -100), new THREE.Vector3(100, 0, 100));

  const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x3b3f45, roughness: 0.9 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xe8d34f, roughness: 0.8 });
  const crossMat = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.85 });
  for (const c of [-45, 45]) {
    const v = new THREE.Mesh(new THREE.BoxGeometry(12, 0.06, 200), asphaltMat);
    v.position.set(c, 0.03, 0);
    scene.add(v);
    const h = new THREE.Mesh(new THREE.BoxGeometry(200, 0.06, 12), asphaltMat);
    h.position.set(0, 0.035, c);
    scene.add(h);
    for (let t = -66; t <= 66; t += 8) {
      if ([-45, 45].some((r) => Math.abs(t - r) < 8)) continue;
      const dv = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 2.4), stripeMat);
      dv.position.set(c, 0.065, t);
      scene.add(dv);
      const dh = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.02, 0.3), stripeMat);
      dh.position.set(t, 0.07, c);
      scene.add(dh);
    }
  }
  for (const [ix, iz] of [[45, 33], [-45, -33], [33, -45], [-33, 45]]) {
    for (let k = -2; k <= 2; k++) {
      const z1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.02, 10), crossMat);
      z1.position.set(ix + k * 1.6, 0.075, iz + 8);
      scene.add(z1);
      const z2 = new THREE.Mesh(new THREE.BoxGeometry(10, 0.02, 0.8), crossMat);
      z2.position.set(ix + 8, 0.075, iz + k * 1.6);
      scene.add(z2);
    }
  }

  sidewalkFrame(0, 0, 38, 38);
  for (const [bx, bz] of [[55, 0], [-55, 0], [0, 55], [0, -55], [55, 55], [-55, 55], [55, -55], [-55, -55]]) {
    sidewalkFrame(bx, bz, 26, 26);
  }

  const grass = new THREE.Mesh(new THREE.BoxGeometry(34, 0.12, 34), new THREE.MeshStandardMaterial({ color: 0x4e7a3a, roughness: 0.95 }));
  grass.position.set(0, 0.06, 0);
  scene.add(grass);
  addColliderMesh(grass);

  const fountainBase = new THREE.Mesh(new THREE.CylinderGeometry(4, 4.4, 0.7, 20), new THREE.MeshStandardMaterial({ color: 0x8d939b, roughness: 0.8 }));
  fountainBase.position.set(0, 0.35, 0);
  scene.add(fountainBase);
  addColliderBox(new THREE.Vector3(-4, 0, -4), new THREE.Vector3(4, 0.7, 4));
  const water = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.1, 20), new THREE.MeshStandardMaterial({ color: 0x3f8fbf, roughness: 0.2, transparent: true, opacity: 0.75 }));
  water.position.set(0, 0.72, 0);
  scene.add(water);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 2.6, 12), new THREE.MeshStandardMaterial({ color: 0xa9b0b8, roughness: 0.7 }));
  pillar.position.set(0, 1.8, 0);
  scene.add(pillar);
  addColliderBox(new THREE.Vector3(-0.8, 0, -0.8), new THREE.Vector3(0.8, 3.2, 0.8));
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 10), new THREE.MeshStandardMaterial({ color: 0xd8b04a, metalness: 0.6, roughness: 0.3 }));
  orb.position.set(0, 3.5, 0);
  scene.add(orb);

  const treePos = [[-13, -13], [-6, -14], [6, -14], [13, -12], [-14, -4], [14, -4], [-14, 2], [13, 5], [6, 13], [-6, 13], [12, 12], [0, -9], [-9, -3], [8, -2]];
  const trunkMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.35, 0.5, 3, 7), new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 }), treePos.length);
  const crownMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.4, 0), new THREE.MeshStandardMaterial({ color: 0x3f6f2f, roughness: 0.95 }), treePos.length);
  const m4 = new THREE.Matrix4();
  treePos.forEach(([tx, tz], i) => {
    m4.makeTranslation(tx, 1.5, tz);
    trunkMesh.setMatrixAt(i, m4);
    m4.makeTranslation(tx, 4.1, tz);
    crownMesh.setMatrixAt(i, m4);
    addColliderBox(new THREE.Vector3(tx - 0.55, 0, tz - 0.55), new THREE.Vector3(tx + 0.55, 3, tz + 0.55));
  });
  scene.add(trunkMesh);
  scene.add(crownMesh);

  for (const [bx2, bz2] of [[12, 2], [-4, -12], [2, 12], [-14, -10]]) {
    solid(1.8, 0.45, 0.6, 0x7a5230, bx2, 0.35, bz2);
    solid(1.8, 0.5, 0.15, 0x7a5230, bx2, 0.75, bz2 - 0.25, { collide: false });
  }

  // arbustos de cobertura y kioscos del parque
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x356229, roughness: 0.95 });
  for (const [sbx, sbz] of [[-10, 8], [10, -8], [-4, 14], [14, 6], [-14, -8], [4, -14]]) {
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 0), bushMat);
    bush.position.set(sbx, 0.7, sbz);
    bush.rotation.y = Math.random() * Math.PI;
    scene.add(bush);
    addColliderBox(new THREE.Vector3(sbx - 1, 0, sbz - 1), new THREE.Vector3(sbx + 1, 1.4, sbz + 1));
  }
  for (const [kx, kz] of [[16, 0], [-16, 0]]) {
    const postGeosK = [];
    const addK = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); postGeosK.push(g); };
    addK(0.18, 2.6, 0.18, -1.1, 1.3, -1.1);
    addK(0.18, 2.6, 0.18, 1.1, 1.3, -1.1);
    addK(0.18, 2.6, 0.18, -1.1, 1.3, 1.1);
    addK(0.18, 2.6, 0.18, 1.1, 1.3, 1.1);
    addK(0.24, 1.0, 2.4, kx > 0 ? 0.7 : -0.7, 0.5, 0); // mostrador
    const kioskFrame = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(postGeosK, false), new THREE.MeshStandardMaterial({ color: 0x2e3338, roughness: 0.6, metalness: 0.3 }));
    kioskFrame.position.set(kx, 0, kz);
    scene.add(kioskFrame);
    const roofK = new THREE.Mesh(new THREE.ConeGeometry(2.2, 0.9, 4), new THREE.MeshStandardMaterial({ color: 0xb3402f, roughness: 0.8 }));
    roofK.position.set(kx, 3.1, kz);
    roofK.rotation.y = Math.PI / 4;
    scene.add(roofK);
    addColliderBox(new THREE.Vector3(kx - 1.6, 0, kz - 1.6), new THREE.Vector3(kx + 1.6, 1.1, kz + 1.6));
  }

  const rx = -8;
  const rz = 8;
  solid(12, 1.1, 7, 0x2e3338, rx, 0.55, rz);
  const canvasFloor = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.12, 6.2), new THREE.MeshStandardMaterial({ color: 0xd8dde4, roughness: 0.7 }));
  canvasFloor.position.set(rx, 1.16, rz);
  scene.add(canvasFloor);
  for (const [px, pz] of [[-5.5, -3], [5.5, -3], [-5.5, 3], [5.5, 3]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.4, 10), new THREE.MeshStandardMaterial({ color: 0x9aa2ad, metalness: 0.6, roughness: 0.4 }));
    post.position.set(rx + px, 2.8, rz + pz);
    scene.add(post);
  }
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xd23b3b });
  for (const [rpx, rpz, len, rot] of [[0, -3, 11, 0], [0, 3, 11, 0], [-5.5, 0, 6, Math.PI / 2]]) {
    const rope = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.08), ropeMat);
    rope.position.set(rx + rpx, 3.9, rz + rpz);
    rope.rotation.y = rot;
    scene.add(rope);
  }
  solid(2.4, 0.36, 0.8, 0x9aa2ad, rx, 0.18, rz + 4.7);
  solid(2.4, 0.72, 0.8, 0x9aa2ad, rx, 0.36, rz + 3.9);

  const hColors = [0xb08968, 0x8da9c4, 0xc4a48d, 0x9caf88];
  buildHouse(55, 0, false, hColors[0]);
  buildHouse(-55, 0, true, hColors[1]);
  buildHouse(0, 55, true, hColors[2]);
  buildHouse(0, -55, false, hColors[3]);

  const bColors = [0xb08968, 0x8da9c4, 0xc4a48d, 0x9caf88];
  buildHouse(28, 28, false, bColors[0]);
  buildHouse(-28, 28, true, bColors[1]);
  buildHouse(28, -28, true, bColors[2]);
  buildHouse(-28, -28, false, bColors[3]);

  // Edificio enorme de varios pisos (escaleras interiores, pasillos y azotea)
  buildTower(55, -55);
  solidBuilding(-55, 55, 14, 5, 14, 0xa48ea4);
  solidBuilding(26, 0, 10, 4, 12, 0x8da9c4);
  solidBuilding(-26, 0, 10, 4, 12, 0xb08968);
  solidBuilding(0, 26, 12, 4, 10, 0x9caf88);
  solidBuilding(0, -26, 12, 4, 10, 0xc4a48d);

  const carColors = [0xa63d3d, 0x3d6ba6, 0xc9c9c9, 0x3da66b];
  [[20, -20, 0.4], [-20, 20, 1.2], [45, -14, 1.2], [-45, 14, 0.4], [14, 45, 0.4], [-14, -45, 1.2], [38, 10, 1.2], [-38, -10, 0.4]].forEach(([cx2, cz2, crot], i) => {
    solid(4.2, 1.3, 2, carColors[i % 4], cx2, 0.75, cz2, { rotY: crot });
    solid(2.2, 0.9, 1.8, 0x2c2f34, cx2, 1.75, cz2, { rotY: crot, collide: false });
  });

  const coverSpots = [
    [20, -12, 6, 0.6, 1.35], [-20, 12, 6, 0.6, 1.35], [12, 20, 0.6, 6, 1.35], [-12, -20, 0.6, 6, 1.35],
    [44, 44, 0.6, 6, 2.4], [-44, -44, 0.6, 6, 2.4], [56, -20, 6, 0.6, 2.4], [-56, 20, 6, 0.6, 2.4],
  ];
  for (const [wx2, wz2, ww, wd, wh] of coverSpots) solid(ww, wh, wd, 0x7d746a, wx2, wh / 2, wz2);

  solid(2, 6, 140, 0x5d564c, -69, 3, 0);
  solid(2, 6, 140, 0x5d564c, 69, 3, 0);
  solid(140, 6, 2, 0x5d564c, 0, 3, -69);
  solid(140, 6, 2, 0x5d564c, 0, 3, 69);
}

buildLobby();

const townGroup = new THREE.Group();
{
  const sceneStart = scene.children.length;
  const colStart = colliders.length;
  buildTown();
  const added = scene.children.splice(sceneStart, scene.children.length - sceneStart);
  townGroup.add(...added);
  townGroup.position.copy(TOWN_OFFSET);
  townGroup.updateMatrixWorld(true);
  scene.add(townGroup);
  for (let i = colStart; i < colliders.length; i++) {
    colliders[i].min.add(TOWN_OFFSET);
    colliders[i].max.add(TOWN_OFFSET);
  }
  for (const d of doorObjs) {
    d.wx = d.pivot.position.x + TOWN_OFFSET.x;
    d.wz = d.pivot.position.z + TOWN_OFFSET.z;
    d.closedMin.add(TOWN_OFFSET);
    d.closedMax.add(TOWN_OFFSET);
  }
}

const playerRoot = new THREE.Group();
scene.add(playerRoot);

const profile = {
  money: 0,
  kills: 0,
  rebirths: 0,
  owned: { melee: ['knife', 'fists'], gun1: ['pistol'], gun2: ['ak27'], explosive: ['grenade'], heal: ['medkit'] },
  ammo: {},
  items: { grenade: 0, dynamite: 0, molotov: 0, c4: 0, bandage: 0, medkit: 2 },
  abilities: {},
  abilityLevels: {},
  perks: { fastReload: false, lightSprint: false, vest: false },
  bombUnlock: false,
};

const PERKS = [
  { id: 'fastReload', name: '⚡ Recarga Rápida', desc: 'Recargas un 35% más rápido.', price: 300 },
  { id: 'lightSprint', name: '🏃 Sprint Ligero', desc: 'Corres un 12% más rápido.', price: 250 },
  { id: 'vest', name: '🦺 Chaleco Antibalas', desc: '+25 HP de vida máxima.', price: 400 },
];
let saveTimer = 0;
function queueSave() {
  saveTimer = 1.2;
}
function doSave() {
  try {
    Boxity.saveData('profile', {
      money: profile.money,
      kills: profile.kills,
      rebirths: profile.rebirths,
      owned: profile.owned,
      ammo: profile.ammo,
      items: profile.items,
      abilities: profile.abilities,
      abilityLevels: profile.abilityLevels,
      perks: profile.perks,
      bombUnlock: profile.bombUnlock,
    });
  } catch (err) {
    console.warn('[Boxity] save', err);
  }
}

const player = {
  hp: 100,
  maxHp: 100,
  vel: new THREE.Vector3(),
  grounded: false,
  crouch: false,
  sliding: false,
  dying: false,
  zone: 'lobby',
  team: 'red',
  activeSlot: 0,
  slotIdx: { melee: 0, gun1: 0, gun2: 0 },
  activeItem: { explosive: 'grenade', heal: 'medkit' },
  aiming: false,
  parachuteOpen: false,
  heli: null,
  heliSeat: -1,
  lastShotAt: 0,
  reloadUntil: 0,
  meleeUntil: 0,
  useUntil: 0,
};
const mov = createMovimientos();
const keys = new Set();
let attackHeld = false;

const equipped = { id: null, kind: null, spec: null, model: null };

function ammoState(gunId) {
  const spec = WEAPON_BY_ID[gunId];
  if (!spec || spec.mag == null) return null;
  if (!profile.ammo[gunId]) profile.ammo[gunId] = { mag: spec.mag, reserve: Math.max(120, spec.reserve ?? 120) };
  const saved = profile.ammo[gunId];
  saved.reserve = Math.max(120, Number(saved.reserve) || 0);
  if (saved.mag == null) saved.mag = spec.mag;
  return saved;
}

function currentWeaponId() {
  const key = SLOT_MAP[player.activeSlot];
  if (key === 'heal' || key === 'explosive') return player.activeItem[key];
  const list = profile.owned[key];
  return list[player.slotIdx[key] % Math.max(1, list.length)] ?? null;
}

let everLocked = false;

const visionHooks = {
  palette: Boxity.getAppearance(),
  sensitivity: 1,
  onLockChange: () => {
    if (document.pointerLockElement) everLocked = true;
    keys.clear();
    attackHeld = false;
    player.aiming = false;
  },
  onMuzzle: (pos) => spawnFlash(pos),
  onShell: (pos) => spawnShell(pos),
};

const vision = createVision({
  camera,
  playerRoot,
  canvas,
  hooks: visionHooks,
});

const SLOT_MAP = ['gun2', 'gun1', 'melee', 'heal', 'explosive'];

function equipCurrent() {
  const id = currentWeaponId();
  if (!id || equipped.id === id) return;
  equipped.id = id;
  if (equipped.model) playerRoot.remove(equipped.model);
  const slotKey = SLOT_MAP[player.activeSlot];
  if (slotKey === 'heal' || slotKey === 'explosive') {
    const spec = ITEM_BY_ID[id];
    const model = buildItemModel(id);
    equipped.model = model;
    equipped.kind = 'item';
    equipped.spec = spec;
    vision.rig.setWeapon(model, 'item', { oneHanded: true });
  } else {
    const spec = WEAPON_BY_ID[id];
    const model = buildWeaponModel(id);
    equipped.model = model;
    equipped.kind = slotKey === 'melee' ? 'melee' : 'gun';
    equipped.spec = spec;
    vision.rig.setWeapon(model, slotKey === 'melee' ? 'melee' : 'gun', { oneHanded: !spec.twoHanded });
  }
  // Animacion de desenfunde al cambiar de slot (pistola: rapida y seca)
  vision.rig.playDraw?.(equipped.id === 'pistol' ? 240 : 360);
  updateHotbar();
}

function cycleSlot(slotIndex) {
  const key = SLOT_MAP[slotIndex];
  if (!key) return;
  if (key === 'heal' || key === 'explosive') {
    const list = profile.owned[key].filter((id) => (profile.items[id] ?? 0) > 0);
    if (!list.length) {
      toast('🎒 Sin ' + (key === 'explosive' ? 'bombas' : 'curaciones'));
      sounds.playError();
      return;
    }
    if (player.activeSlot === slotIndex) {
      const cur = list.indexOf(player.activeItem[key]);
      player.activeItem[key] = list[(cur + 1) % list.length];
    } else if (!list.includes(player.activeItem[key])) {
      player.activeItem[key] = list[0];
    }
  } else {
    const list = profile.owned[key];
    if (!list.length) {
      sounds.playError();
      return;
    }
    if (player.activeSlot === slotIndex) {
      player.slotIdx[key] = (player.slotIdx[key] + 1) % list.length;
    }
  }
  player.activeSlot = slotIndex;
  equipped.id = null;
  equipCurrent();
}

function spawnFlash(pos) {
  const light = new THREE.PointLight(0xffcc66, 14, 9);
  light.position.copy(pos);
  scene.add(light);
  setTimeout(() => scene.remove(light), 60);
}

const shells = [];
const shellGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.05, 6);
const shellMat = new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.9, roughness: 0.3 });
function spawnShell(pos) {
  const mesh = new THREE.Mesh(shellGeo, shellMat);
  mesh.position.copy(pos);
  mesh.userData.vel = new THREE.Vector3((Math.random() - 0.2) * 2.2, 1.6 + Math.random(), (Math.random() - 0.5) * 1.2);
  mesh.userData.spin = new THREE.Vector3(Math.random() * 12, Math.random() * 12, Math.random() * 12);
  mesh.userData.life = 1.1;
  scene.add(mesh);
  shells.push(mesh);
  if (shells.length > 40) scene.remove(shells.shift());
}

const tracers = [];
function spawnTracer(from, to, color = 0xffe08a) {
  const geo = new THREE.BufferGeometry().setFromPoints([from.clone(), to.clone()]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 }));
  scene.add(line);
  tracers.push({ line, life: 0.09 });
}

const parts = [];
function spawnParticles(pos, color, count = 12, speed = 5, size = 0.08, life = 0.5) {
  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 6, 5), new THREE.MeshBasicMaterial({ color }));
    mesh.position.copy(pos);
    mesh.userData.vel = new THREE.Vector3((Math.random() - 0.5) * speed, Math.random() * speed * 0.8 + 1, (Math.random() - 0.5) * speed);
    mesh.userData.life = life * (0.6 + Math.random() * 0.8);
    scene.add(mesh);
    parts.push(mesh);
  }
  while (parts.length > 220) scene.remove(parts.shift());
}

function makeBlockyAvatar(colors = {}, props = {}) {
  const root = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: colors.skinColor ?? 0xe7b899, roughness: 0.6 });
  const shirt = new THREE.MeshStandardMaterial({ color: colors.shirtColor ?? 0x315d9c, roughness: 0.7 });
  const pants = new THREE.MeshStandardMaterial({ color: colors.pantsColor ?? 0x2c2f38, roughness: 0.8 });
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.75, 0.4), shirt);
  torso.position.y = 1.12;
  root.add(torso);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), skin);
  head.name = 'head';
  head.position.y = 1.72;
  root.add(head);
  const shoulderScale = Number(props.shoulderWidth) > 0 ? Number(props.shoulderWidth) / 0.5 : 1;
  const armLenScale = Number(props.armLength) > 0 ? Number(props.armLength) / 0.7 : 1;
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.7, 0.2), shirt);
    arm.scale.y = armLenScale;
    arm.position.set(side * 0.47 * shoulderScale, 1.49 - 0.35 * armLenScale, 0);
    arm.name = side < 0 ? 'armL' : 'armR';
    root.add(arm);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.75, 0.24), pants);
    leg.position.set(side * 0.18, 0.37, 0);
    leg.userData.leg = side;
    leg.name = side < 0 ? 'legL' : 'legR';
    root.add(leg);
  }
  root.traverse((o) => { o.frustumCulled = false; });
  return root;
}

function applyProportionsHeight(model, props = {}) {
  const target = Number(props?.height) > 0 ? Number(props.height) : 1.8;
  try {
    const box = new THREE.Box3().setFromObject(model);
    const h = Math.max(0.01, box.max.y - box.min.y);
    model.scale.multiplyScalar(target / h);
    const box2 = new THREE.Box3().setFromObject(model);
    model.position.y -= box2.min.y;
  } catch (err) {
    console.warn('[avatar] proportions', err);
  }
}

async function buildRemoteAvatar(entry) {
  let model = null;
  try {
    model = await Boxity.createCharacter(entry.outfit ?? null);
  } catch (err) {
    console.warn('[Boxity] avatar', err);
  }
  if (!model || !model.isObject3D) {
    model = makeBlockyAvatar(entry ?? {}, entry?.proportions ?? {});
  } else {
    try {
      applyProportionsHeight(model, entry?.proportions ?? {});
      model.traverse((o) => {
        if (o.name && /head|cara|face/i.test(o.name)) o.visible = false;
      });
    } catch (err) {
      console.warn('[Boxity] normalize', err);
    }
  }
  return model;
}

const bots = [];
const SIM_NAMES = ['Rayo', 'Tornado', 'Cóndor', 'Relámpago', 'Titán', 'Vórtice', 'Furia', 'Sombra', 'Coloso', 'Cometa', 'Puma', 'Trueno', 'Halcón', 'Dinamo', 'Machete'];
const SIM_TOWN_SPOTS = [
  [-25, 0], [25, 0], [-52, 0], [52, 0],
  [0, -25], [0, 25], [0, -52], [0, 52],
  [-25, -25], [25, 25], [-25, 25], [25, -25],
  [-45, -45], [45, 45], [-45, 45], [45, -45],
];
const BOT_COLORS = [0xd23b3b, 0x3b6bd2, 0x3bd26b, 0xd2b23b, 0x9b3bd2, 0xd26b3b, 0x3bd2c4, 0xb23bd2, 0xd23b8a, 0x6bd23b, 0x3b8ad2, 0xd2a23b, 0x8a3bd2, 0x3bd25d, 0xd25d3b];
const BOT_SKINS = [0xe7b899, 0xc98d5f, 0x8d5a3b, 0xf2d1b0, 0x6b4429];
const BOT_PANTS = [0x2c2f38, 0x1f2937, 0x3a3226, 0x26323d, 0x372c3d];
const BOT_COVER = [[25, 25], [-25, 25], [25, -25], [-25, -25], [55, 8], [-55, -8], [8, 55], [-8, -55], [20, -12], [-20, 12], [12, 20], [-12, -20], [44, 44], [-44, -44], [56, -20], [-56, 20], [0, -32], [0, 32], [-28, -28], [28, 28], [28, -28], [-28, 28], [-44, 44], [44, -44]];

function addBot(name, team = null) {
  const idx = bots.length % SIM_NAMES.length;
  const mesh = makeBlockyAvatar({
    shirtColor: BOT_COLORS[idx],
    skinColor: BOT_SKINS[(idx * 3 + 1) % BOT_SKINS.length],
    pantsColor: BOT_PANTS[(idx * 2 + 1) % BOT_PANTS.length],
  });
  const bot = {
    name: name ?? SIM_NAMES[idx],
    team: team ?? (mode === 'teams' ? (bots.length % 2 === 0 ? 'blue' : 'red') : null),
    hp: 100,
    alive: true,
    weapon: 'ak27',
    mesh,
    pos: new THREE.Vector3(TOWN_OFFSET.x + SIM_TOWN_SPOTS[idx][0], 0, TOWN_OFFSET.z + SIM_TOWN_SPOTS[idx][1]),
    yaw: Math.random() * Math.PI * 2,
    nextShot: 0,
    nextThink: 0,
    strafe: Math.random() < 0.5 ? 1 : -1,
    respawnAt: 0,
    roundKills: 0,
    markedUntil: 0,
    engaged: false,
    marker: null,
    // --- IA Pro ---
    ammo: { ak27: 30, pistol: 12 },
    slot: 'ak27',
    burstLeft: 0,
    zone: 'town',
    dropAt: 0,
    target: null,
    targetIsPlayer: false,
    lastKnown: new THREE.Vector3(),
    lastSeenAt: -999999,
    seesPlayer: false,
    grenadeCd: 0,
    healUntil: 0,
    nextHealTick: 0,
    reloadAt: 0,
    hitAt: 0,
    jumpCd: 0,
    jumpUntil: 0,
    dashCd: 0,
    dashUntil: 0,
    dashDir: { x: 0, z: 0 },
    heli: null,
    heliSeat: -1,
    heliUntil: 0,
    speedMul: 0.85 + Math.random() * 0.3,
    accuracyMul: 0.6 + Math.random() * 0.4,
    lastPlayerHitAt: 0,
    walkT: Math.random() * 10,
    legL: null,
    legR: null,
    armL: null,
    armR: null,
  };
  mesh.traverse((o) => {
    if (o.name === 'legL') bot.legL = o;
    else if (o.name === 'legR') bot.legR = o;
    else if (o.name === 'armL') bot.armL = o;
    else if (o.name === 'armR') bot.armR = o;
  });
  scene.add(bot.mesh);
  bots.push(bot);
  return bot;
}

const remotes = new Map();
const remoteTargets = new Map();

function spawnRemoteAvatar(id, entry) {
  if (remotes.has(id)) return;
  const root = new THREE.Group();
  scene.add(root);
  const pending = { root, mesh: null, target: { x: SPAWN.x, y: LOBBY_Y, z: SPAWN.z + 2, yaw: 0, crouch: false, zone: 'lobby' } };
  remotes.set(id, pending);
  buildRemoteAvatar(entry ?? {}).then((mesh) => {
    if (!remotes.has(id)) return;
    pending.mesh = mesh;
    root.add(mesh);
  });
}

function removeRemote(id) {
  const entry = remotes.get(id);
  if (!entry) return;
  scene.remove(entry.root);
  remotes.delete(id);
  remoteTargets.delete(id);
}

let mode = 'ffa';
let modeVoted = false;
let fightOpen = false;
let roundEndsAt = 0;
let podiumOpen = false;
let shopOpenKind = null;
const deployCountdown = { active: false, endsAt: 0, lastBeep: 99 };

function startRound() {
  fightOpen = true;
  roundEndsAt = performance.now() + ROUND_TIME * 1000;
  if (ui.roundClock) ui.roundClock.hidden = false;
  sounds.playBell();
}

function startDeployCountdown() {
  if (deployCountdown.active) return;
  deployCountdown.active = true;
  deployCountdown.endsAt = performance.now() + 10000;
  deployCountdown.lastBeep = 10;
  if (ui.deployCountdown) ui.deployCountdown.hidden = false;
  if (ui.modePanel) ui.modePanel.hidden = true;
}

function updateDeployCountdown(now) {
  if (!deployCountdown.active) return;
  const remain = Math.max(0, deployCountdown.endsAt - now);
  const secs = Math.ceil(remain / 1000);
  if (ui.deployCountdown) ui.deployCountdown.textContent = '⏳ Iniciando partida en 0:' + String(Math.min(10, secs)).padStart(2, '0') + '...';
  if (secs <= 3 && secs < deployCountdown.lastBeep) {
    deployCountdown.lastBeep = secs;
    sounds.playBeep(secs === 1);
  }
  if (remain <= 0) {
    deployCountdown.active = false;
    if (ui.deployCountdown) ui.deployCountdown.hidden = true;
    deployToHelicopters();
  }
}

function deployToHelicopters() {
  player.dying = false;
  player.hp = player.maxHp;
  player.aiming = false;
  player.rmbAim = false;
  player.parachuteOpen = false;
  player.vel.set(0, 0, 0);
  profile.items.grenade = profile.bombUnlock ? (ITEM_BY_ID.grenade?.stack ?? 3) : 0;
  profile.items.medkit = ITEM_BY_ID.medkit?.stack ?? 2;
  player.activeItem.explosive = 'grenade';
  player.activeItem.heal = 'medkit';
  const heliPos = mode === 'teams' ? (player.team === 'blue' ? BLUE_PLANE : RED_PLANE) : FFA_PLANE;
  playerRoot.position.copy(heliPos).add(new THREE.Vector3(0, 0.3, 1.5));
  vision.vision.yaw = Math.PI;
  vision.applyLook();
  player.zone = 'plane';
  for (const bot of bots) {
    bot.pos.set(heliPos.x + (Math.random() - 0.5) * 3, heliPos.y + 0.4, heliPos.z + 2 + (Math.random() - 0.5) * 3);
    bot.alive = true;
    bot.hp = 100;
    bot.mesh.visible = true;
  }
  for (const [, remote] of remotes) {
    remote.target.x = heliPos.x + (Math.random() - 0.5) * 3;
    remote.target.y = heliPos.y + 0.4;
    remote.target.z = heliPos.z + 2 + (Math.random() - 0.5) * 3;
    remote.target.zone = 'lobby';
  }
  sounds.playDeploy();
  try { Boxity.showAdScreen('gameplay'); } catch {}
  toast('🚁 Salta por la compuerta con [E]!');
  if (ui.zone) ui.zone.textContent = 'Avión de Despliegue (inmune)';
  startRound();
}

function launchToTown() {
  playerRoot.position.copy(TOWN_JUMP);
  player.vel.set(0, 0, 0);
  player.zone = 'town';
  player.parachuteOpen = false;
  vision.vision.yaw = 0;
  vision.applyLook();
  if (ui.zone) ui.zone.textContent = 'Cayendo al Pueblo';
  sounds.startWind();
  bots.forEach((bot, i) => {
    const spot = SIM_TOWN_SPOTS[i % SIM_TOWN_SPOTS.length];
    bot.pos.set(TOWN_OFFSET.x + spot[0] + (Math.random() - 0.5) * 8, 0, TOWN_OFFSET.z + spot[1] + (Math.random() - 0.5) * 8);
  });
}

function respawnPlayer() {
  hideDeathUI();
  document.body.classList.remove('in-death');
  if (player.heli) {
    const h = player.heli;
    if (player.heliSeat >= 0 && player.heliSeat < h.seats.length) h.seats[player.heliSeat] = null;
    player.heli = null;
    player.heliSeat = -1;
  }
  player.dying = false;
  player.hp = player.maxHp;
  player.vel.set(0, 0, 0);
  player.parachuteOpen = false;
  player.zone = 'lobby';
  deployToHelicopters();
}

function clearBots() {
  for (const bot of bots) {
    if (bot.heli && bot.heliSeat >= 0 && bot.heliSeat < bot.heli.seats.length) bot.heli.seats[bot.heliSeat] = null;
    scene.remove(bot.mesh);
  }
  bots.length = 0;
  if (ui.roomCount) ui.roomCount.textContent = (1 + remotes.size) + '/16';
  updateModeVote();
}

function spawnProBots() {
  clearBots();
  const count = Math.max(0, Math.min(15, 16 - 1 - remotes.size));
  for (let i = 0; i < count; i++) {
    const team = mode === 'teams' ? (i < 8 ? 'blue' : 'red') : null;
    addBot(null, team);
  }
  const now = performance.now();
  bots.forEach((bot, i) => {
    const plane = mode === 'teams' ? deployPlanes[bot.team === 'blue' ? 'blue' : 'red'] : deployPlanes.ffa;
    bot.zone = 'plane';
    bot.dropAt = now + 1200 + i * 220;
    bot.pos.set(plane.body.position.x + (Math.random() - 0.5) * 2.5, plane.body.position.y + 0.3, plane.body.position.z + 1.2 + (Math.random() - 0.5) * 2.4);
    bot.mesh.visible = true;
  });
}

function toggleSimulate16() {
  if (bots.length > 0) {
    clearBots();
    toast('🤖 Bots simulados retirados de la sala');
    return;
  }
  spawnProBots();
  toast('🤖 Sala llena: tú + 15 bots Pro IA');
  if (!fightOpen && !deployCountdown.active) startDeployCountdown();
}

function ensureBots() {
  const target = Math.max(0, Math.min(15, 16 - 1 - remotes.size));
  while (bots.length < target) addBot(null, mode === 'teams' ? (bots.length % 2 === 0 ? 'blue' : 'red') : null);
}

function roomPlayerCount() {
  return 1 + remotes.size + bots.length;
}

// Votacion de modo: solo aparece (discreta, arriba al centro) con 4+ jugadores
// en la sala; se oculta al votar, al empezar el despliegue o si baja de 4.
function updateModeVote() {
  if (!ui.modePanel) return;
  if (modeVoted || fightOpen || deployCountdown.active || podiumOpen) {
    ui.modePanel.hidden = true;
    return;
  }
  ui.modePanel.hidden = roomPlayerCount() < 4;
  if (!ui.modePanel.hidden && reservedAreas.length) layoutAroundReserved();
}

function chooseMode(m) {
  modeVoted = true;
  mode = m;
  if (m === 'teams') {
    player.team = 'red';
    bots.forEach((bot, i) => { bot.team = i % 2 === 0 ? 'blue' : 'red'; });
    toast('🔴🔵 TEAM VS TEAM: 2 aviones de bando');
  } else {
    for (const bot of bots) bot.team = null;
    toast('⚔️ TODOS CONTRA TODOS: avión central');
  }
  ensureBots();
  setPlanesForMode();
  if (ui.modePanel) ui.modePanel.hidden = true;
  deployToHelicopters();
}

if (ui.modeFfa) ui.modeFfa.addEventListener('click', () => chooseMode('ffa'));
if (ui.modeTeams) ui.modeTeams.addEventListener('click', () => chooseMode('teams'));
if (ui['simulate-16']) ui['simulate-16'].addEventListener('click', toggleSimulate16);
if (ui['debug-toggle']) ui['debug-toggle'].addEventListener('click', () => {
  const btn = ui['simulate-16'];
  if (!btn) return;
  btn.hidden = !btn.hidden;
  if (btn.hidden) toast('🤖 Botón de debug oculto');
});

let activeAbility = null;
function damagePlayer(amount, fromPos = null) {
  if (player.dying || player.hp <= 0) return;
  if (player.zone === 'plane') return;
  let dmg = amount;
  if (activeAbility && activeAbility.id === 'armor' && performance.now() < activeAbility.until) dmg *= 0.5;
  player.hp = Math.max(0, player.hp - dmg);
  sounds.playHurt();
  if (ui.damageVignette) {
    ui.damageVignette.classList.add('hit');
    setTimeout(() => ui.damageVignette.classList.remove('hit'), 350);
  }
  if (fromPos) showDamageIndicator(fromPos);
  if (player.hp <= 0) killPlayer();
}

function showDamageIndicator(fromPos) {
  if (!ui.damageIndicator) return;
  const dx = fromPos.x - playerRoot.position.x;
  const dz = fromPos.z - playerRoot.position.z;
  const rel = Math.atan2(dx, dz) - vision.vision.yaw + Math.PI;
  ui.damageIndicator.style.transform = 'translate(-50%, -50%) rotate(' + (rel * 180 / Math.PI) + 'deg)';
  ui.damageIndicator.classList.add('show');
  clearTimeout(ui.damageIndicator._t);
  ui.damageIndicator._t = setTimeout(() => ui.damageIndicator.classList.remove('show'), 700);
}

// --- Death screen oficial de Boxity ---
// El respawn NUNCA es automatico: pasa por deathScreen.respawn() (solo true
// cuando el countdown llega a 0) o por 'respawn_request' del portal (instantaneo).
let deathHandle = null;
let deathCountdownSeen = false;

function updateDeathUI(n) {
  deathCountdownSeen = true;
  const btn = ui.respawnBtn;
  if (!btn) return;
  const count = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  btn.textContent = count > 0 ? 'RESPAWN (' + count + ')' : 'RESPAWN';
  btn.disabled = count > 0;
}

function showDeathUI() {
  deathHandle = Boxity.showDeathScreen();
  deathCountdownSeen = false;
  try {
    deathHandle?.onCountdown?.((n) => updateDeathUI(Number(n) || 0));
  } catch {}
  // Fuera de Boxity el countdown es 0 inmediato: si nadie mando el conteo,
  // habilitamos el boton tras un breve grace period.
  setTimeout(() => {
    if (!deathCountdownSeen) updateDeathUI(0);
  }, 600);
  if (ui.deathPanel) ui.deathPanel.hidden = false;
}

function hideDeathUI() {
  if (ui.deathPanel) ui.deathPanel.hidden = true;
  try {
    Boxity.hideDeathScreen();
  } catch {}
  deathHandle = null;
}

function killPlayer() {
  if (player.dying) return;
  player.dying = true;
  try {
    Boxity.reportDeath({ zone: player.zone });
  } catch (err) {
    console.warn('[Boxity]', err);
  }
  try {
    if (!isAdCoolingDown()) {
      pauseForAd();
      Promise.resolve(Boxity.showInterstitialAd?.())
        .catch(() => {})
        .finally(() => resumeAfterAd());
    }
  } catch {}
  document.body.classList.add('in-death');
  sounds.playHeartbeat();
  showDeathUI();
}

if (ui.respawnBtn) ui.respawnBtn.addEventListener('click', () => {
  // Gate oficial: solo respawneamos si deathScreen.respawn() retorna true
  if (deathHandle && !Boxity.deathRespawn(deathHandle)) return;
  hideDeathUI();
  document.body.classList.remove('in-death');
  respawnPlayer();
});

function shoot() {
  const now = performance.now();
  if (player.dying || now < player.lastShotAt || now < player.reloadUntil) return;
  const mounted = player.zone === 'plane' || (player.heli && !player.heli.combat);
  if (mounted && player.activeSlot !== 3) {
    if (!player.blockedFireToastAt || now - player.blockedFireToastAt > 2500) {
      player.blockedFireToastAt = now;
      toast('🚫 Sin disparar a bordo · sáltate con [F] para atacar');
    }
    return;
  }
  if (player.activeSlot === 4) {
    useExplosive();
    return;
  }
  if (player.activeSlot === 3) {
    useHeal();
    return;
  }
  if (player.activeSlot === 2) {
    meleeAttack(now);
    return;
  }
  const spec = equipped.spec;
  if (!spec || equipped.kind !== 'gun') return;
  const ammo = ammoState(spec.id);
  if (!ammo) return;
  if (ammo.mag <= 0) {
    reload();
    return;
  }
  player.lastShotAt = now + 60000 / spec.rpm;
  ammo.mag -= 1;
  sounds.playShot(spec.id);
  vision.rig.playShot();
  vision.recoilKick(0.0045 + Math.random() * 0.003);

  const pellets = spec.pellets ?? 1;
  const aim = getAimRay();
  const origin = aim.origin;
  const baseDir = aim.dir;
  const spreadMul = player.aiming ? 0.35 : 1;
  for (let p = 0; p < pellets; p++) {
    const dir = baseDir.clone();
    dir.x += (Math.random() - 0.5) * spec.spread * 2 * spreadMul;
    dir.y += (Math.random() - 0.5) * spec.spread * 2 * spreadMul;
    dir.z += (Math.random() - 0.5) * spec.spread * 2 * spreadMul;
    dir.normalize();
    fireHitscan(origin, dir, spec);
  }
  queueSave();
  updateHotbar();
}

function botFromObject(obj) {
  for (const bot of bots) {
    let node = obj;
    while (node) {
      if (bot.mesh === node) return bot;
      node = node.parent;
    }
  }
  return null;
}

function heliFromObject(obj) {
  let node = obj;
  while (node) {
    for (const h of flyHelis) if (h.body === node) return h;
    node = node.parent;
  }
  return null;
}

function isOwnRigPart(obj) {
  let node = obj;
  while (node) {
    if (node === playerRoot || node === camera) return true;
    node = node.parent;
  }
  return false;
}

function fireHitscan(origin, dir, spec) {
  const ray = new THREE.Raycaster(origin, dir, 0.1, spec.range);
  ray.camera = camera;
  const targets = bots.filter((b) => b.alive && isEnemy(b)).map((b) => b.mesh);
  const hits = ray.intersectObjects(targets, true);
  const wallHits = ray.intersectObjects(scene.children, true).filter((h) => !targets.includes(h.object) && !botFromObject(h.object) && !isOwnRigPart(h.object) && heliFromObject(h.object) !== player.heli);
  const wall = wallHits.length ? wallHits[0] : null;
  const hit = hits.length ? hits[0] : null;
  const wallHeli = wall ? heliFromObject(wall.object) : null;
  if (wallHeli && wallHeli.combat && wallHeli.alive && wallHeli.team !== player.team && (!hit || wall.distance < hit.distance)) {
    damageHeli(wallHeli, spec.dmg);
    spawnParticles(wall.point, 0xffd27a, 6, 3.4, 0.05, 0.35);
    return;
  }
  const endPoint = hit && (!wall || hit.distance < wall.distance) ? hit.point : wall ? wall.point : origin.clone().addScaledVector(dir, spec.range);
  spawnTracer(origin, endPoint);
  if (hit && (!wall || hit.distance < wall.distance)) {
    const bot = botFromObject(hit.object);
    if (bot) {
      let dmg = spec.id === 'ak27' ? 18 : spec.dmg;
      const dist = hit.distance;
      if (spec.id === 'shotgun') dmg *= dist <= 8 ? 1 : Math.max(0.15, 1 - (dist - 8) / 12);
      if (spec.id === 'sniper') dmg *= dist >= 20 ? 1.25 : 1;
      const headshot = hit.object.name === 'head';
      if (headshot) dmg *= 2;
      flashHitmarker(headshot);
      damageBot(bot, dmg, null, headshot);
      spawnParticles(hit.point, 0xd23b3b, 6, 3, 0.05, 0.4);
      sounds.playHitConfirm();
    }
  } else if (wall) {
    spawnParticles(wall.point, 0xffd27a, 5, 3, 0.04, 0.3);
  }
}

function isEnemy(bot) {
  if (mode !== 'teams') return true;
  return bot.team !== player.team;
}

function damageBot(bot, dmg, killerBot = null, headshot = false) {
  if (!bot.alive) return;
  bot.hp -= dmg;
  bot.hitAt = performance.now();
  if (!killerBot) bot.lastPlayerHitAt = performance.now();
  if (bot.hp <= 0) {
    bot.alive = false;
    bot.mesh.visible = false;
    if (bot.heli && bot.heliSeat >= 0 && bot.heliSeat < bot.heli.seats.length) bot.heli.seats[bot.heliSeat] = null;
    bot.heli = null;
    bot.heliSeat = -1;
    if (killerBot) {
      killerBot.roundKills += 1;
      if (bot.lastPlayerHitAt && performance.now() - bot.lastPlayerHitAt < 5000) {
        profile.money += 40;
        queueSave();
        toast('🤝 Asistencia en ' + bot.name + ' (+$40)');
      }
    } else {
      player.kills += 1;
      if (headshot) profile.headshots = (profile.headshots ?? 0) + 1;
      const mult = activeAbility?.id === 'magnet' && performance.now() < activeAbility.until ? 2 : 1;
      const reward = (100 + (headshot ? 50 : 0)) * mult;
      profile.money += reward;
      queueSave();
      sounds.playBell();
      toast(headshot ? '🎯 Headshot a ' + bot.name + ' (+$' + reward + ')' : '💥 Eliminaste a ' + bot.name + ' (+$' + reward + ')');
      try {
        Boxity.submitScore(profile.kills);
        Boxity.reportStats({ kills: profile.kills, money: profile.money, headshots: profile.headshots ?? 0 });
      } catch (err) {
        console.warn('[Boxity]', err);
      }
      updateHotbar();
    }
    if (bot.zone === 'town') spawnBotDrop(bot.pos);
    bot.respawnAt = performance.now() + 6000;
  }
}

let hitmarkerTimer = 0;
function flashHitmarker(headshot) {
  const ch = document.getElementById('crosshair');
  if (!ch) return;
  ch.classList.remove('hit', 'head');
  void ch.offsetWidth;
  ch.classList.add(headshot ? 'head' : 'hit');
  clearTimeout(hitmarkerTimer);
  hitmarkerTimer = setTimeout(() => ch.classList.remove('hit', 'head'), 120);
}

const botDrops = [];
function spawnBotDrop(pos) {
  if (botDrops.length >= 12) {
    const old = botDrops.shift();
    scene.remove(old.mesh);
  }
  const kind = Math.random() < 0.5 ? 'ammo' : 'medkit';
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshStandardMaterial({ color: kind === 'ammo' ? 0x3da66b : 0xd23b3b, emissive: kind === 'ammo' ? 0x1f5c38 : 0x5c1f1f, emissiveIntensity: 0.7 }));
  mesh.position.set(pos.x, 0.6, pos.z);
  scene.add(mesh);
  botDrops.push({ mesh, kind, until: performance.now() + 30000 });
}

function meleeAttack(now) {
  if (now < player.meleeUntil) return;
  player.meleeUntil = now + 450;
  vision.rig.playMelee();
  sounds.playMelee(false);
  setTimeout(() => {
    const aim = getAimRay();
    const origin = aim.origin;
    const dir = aim.dir;
    const spec = equipped.spec ?? WEAPON_BY_ID.fists;
    const range = (spec.range ?? 2.6) + 0.5;
    const ray = new THREE.Raycaster(origin, dir, 0.1, range);
    ray.camera = camera;
    const targets = bots.filter((b) => b.alive && isEnemy(b)).map((b) => b.mesh);
    const hits = ray.intersectObjects(targets, true);
    let bot = hits.length ? botFromObject(hits[0].object) : null;
    if (!bot) {
      // fallback por distancia + ángulo (el ray puede chocar con muebles o geometría propia)
      const pr = playerRoot.position;
      const fw = new THREE.Vector3(dir.x, 0, dir.z).normalize();
      for (const b of bots) {
        if (!b.alive || !isEnemy(b)) continue;
        const d = b.pos.distanceTo(pr);
        if (d > range + 0.8) continue;
        const to = new THREE.Vector3(b.pos.x - pr.x, 0, b.pos.z - pr.z).normalize();
        if (to.dot(fw) > 0.55) { bot = b; break; }
      }
    }
    if (bot) {
      const headshot = Boolean(hits.length && hits[0].object.name === 'head');
      flashHitmarker(headshot);
      damageBot(bot, (spec.dmg ?? 12) * (headshot ? 2 : 1), null, headshot);
      sounds.playMelee(true);
    }
  }, 140);
}

function reload() {
  const spec = equipped.spec;
  if (!spec || equipped.kind !== 'gun' || spec.mag == null) return;
  const now = performance.now();
  if (now < player.reloadUntil) return;
  const ammo = ammoState(spec.id);
  if (!ammo || ammo.reserve <= 0 || ammo.mag >= spec.mag) return;
  player.aiming = false;
  const rt = profile.perks.fastReload ? 1100 : 1700;
  player.reloadUntil = now + rt;
  sounds.playReload();
  vision.rig.playReload(rt);
  setTimeout(() => {
    const take = Math.min(spec.mag - ammo.mag, ammo.reserve);
    ammo.mag += take;
    ammo.reserve -= take;
    updateHotbar();
    queueSave();
  }, rt - 200);
}

const projectiles = [];
const fireZones = [];

function useExplosive() {
  const now = performance.now();
  if (now < player.useUntil) return;
  const id = player.activeItem.explosive;
  if ((profile.items[id] ?? 0) <= 0) return;
  player.useUntil = now + 700;
  profile.items[id] -= 1;
  vision.rig.playThrow(600);
  const aim = getAimRay();
  const origin = aim.origin;
  const dir = aim.dir;
  const mesh = buildItemModel(id);
  mesh.position.copy(origin).addScaledVector(dir, 0.5);
  scene.add(mesh);
  if (id === 'c4') {
    projectiles.push({ mesh, kind: 'c4', vel: dir.clone().multiplyScalar(9).add(new THREE.Vector3(0, 3, 0)), bornAt: now, stuck: false, done: false });
    toast('📡 C4 lanzado — detonas con [Q]');
  } else if (id === 'dynamite') {
    mesh.position.set(playerRoot.position.x, Math.max(0.1, playerRoot.position.y - 1.4), playerRoot.position.z);
    projectiles.push({ mesh, kind: 'dynamite', bornAt: now, fuse: 3000, done: false });
    toast('💣 Dinamita plantada (3s)');
  } else {
    projectiles.push({ mesh, kind: id, vel: dir.clone().multiplyScalar(13).add(new THREE.Vector3(0, 5, 0)), bornAt: now, fuse: id === 'grenade' ? 2500 : 1500, done: false });
  }
  updateHotbar();
  queueSave();
}

function detonateC4() {
  const proj = projectiles.find((p) => p.kind === 'c4' && !p.done);
  if (!proj) return;
  explode(proj.mesh.position, 130, 7);
  scene.remove(proj.mesh);
  proj.done = true;
}

function explode(pos, dmg, radius, killerBot = null) {
  sounds.playExplosion();
  spawnParticles(pos, 0xffa03a, 26, 9, 0.14, 0.7);
  spawnParticles(pos, 0x555555, 16, 4, 0.22, 1.2);
  const flash = new THREE.PointLight(0xffaa44, 30, radius * 4);
  flash.position.copy(pos);
  scene.add(flash);
  setTimeout(() => scene.remove(flash), 120);
  for (const bot of bots) {
    if (!bot.alive) continue;
    const d = bot.pos.distanceTo(pos);
    if (d < radius) damageBot(bot, dmg * (1 - d / radius), killerBot);
  }
  for (const h of flyHelis) {
    if (!h.combat || !h.alive || (h.team && h.team === player.team)) continue;
    const d = h.body.position.distanceTo(pos);
    const r = radius + 3;
    if (d < r) damageHeli(h, dmg * (1 - d / r));
  }
  const pd = playerRoot.position.distanceTo(pos);
  if (pd < radius) damagePlayer(dmg * (1 - pd / radius), pos);
}

function useHeal() {
  const now = performance.now();
  if (now < player.useUntil) return;
  const id = player.activeItem.heal;
  if ((profile.items[id] ?? 0) <= 0) return;
  player.useUntil = now + 1600;
  vision.rig.playHeal(1400);
  setTimeout(() => {
    profile.items[id] -= 1;
    const heal = id === 'medkit' ? 0.6 : 0.25;
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * heal);
    sounds.playPurchase();
    toast('🏥 +' + Math.round(player.maxHp * heal) + ' HP');
    updateHotbar();
    queueSave();
  }, 1300);
}

function useAbility() {
  const owned = Object.keys(profile.abilities);
  if (!owned.length) {
    toast('⚡ Compra una habilidad en la tienda');
    return;
  }
  const id = owned[player.abilityIdx ?? 0] ?? owned[0];
  const spec = ABILITY_BY_ID[id];
  if (!spec) return;
  const now = performance.now();
  const dur = abilityDuration(profile.abilityLevels[id] ?? 1);
  if (activeAbility && now < activeAbility.until && activeAbility.id === id) return;
  activeAbility = { id, until: now + dur };
  sounds.playDeploy();
  toast(spec.icon + ' ' + spec.name + ' activa (' + Math.round(dur / 1000) + 's)');
  if (id === 'quake') explode(playerRoot.position.clone(), 40, 8);
  if (id === 'leap') player.vel.y = 14;
  if (ui.ability) ui.ability.textContent = '⚡ [F] ' + spec.name;
}

const interactables = LOBBY_SHOPS.map((st) => ({ x: st.x, y: LOBBY_Y, z: st.z, r: 2.8, label: st.label, kind: st.kind }));

let nearInteract = null;
function updateInteract() {
  nearInteract = null;
  const p = playerRoot.position;
  for (const it of interactables) {
    const d = Math.hypot(p.x - it.x, p.z - it.z) + Math.abs(p.y - it.y) * 0.5;
    if (d < it.r) {
      nearInteract = it;
      break;
    }
  }
  if (!nearInteract && player.zone === 'plane') {
    nearInteract = { label: '🪂 Saltar al Pueblo [E]', kind: 'jump' };
  }
  if (!nearInteract && !player.heli) {
    for (const h of flyHelis) {
      if (h.combat && !h.alive) continue;
      const d = Math.hypot(p.x - h.body.position.x, p.z - h.body.position.z) + Math.abs(p.y - h.body.position.y) * 0.4;
      if (d < 5) {
        nearInteract = { label: '🚁 Abordar helicóptero [F]', kind: 'info' };
        break;
      }
    }
  }
  if (player.heli) {
    nearInteract = { label: '🚁 [F] Saltar del helicóptero', kind: 'info' };
  }
  if (!nearInteract) {
    for (const d of doorObjs) {
      const dist = Math.hypot(p.x - d.wx, p.z - d.wz);
      if (dist < 2.4) {
        nearInteract = { label: d.open ? '🚪 Cerrar puerta [F]' : '🚪 Abrir puerta [F]', kind: 'door' };
        break;
      }
    }
  }
  const hint = everLocked ? '' : '🎥 Haz clic para capturar el mouse · WASD moverse · Shift correr · Espacio saltar';
  if (ui.roomStatus) ui.roomStatus.textContent = hint + (nearInteract ? (hint ? ' · ' : '') + nearInteract.label : '');
}

function statusText() {
  if (deployCountdown.active) return '⏳ Iniciando partida...';
  if (!fightOpen) return '⏳ Esperando jugadores: ' + (bots.length + 1 + remotes.size) + '/16 — pulsa [B]';
  return '🔥 ¡Combate abierto!';
}

function openShop(kind) {
  shopOpenKind = kind;
  try { Boxity.showAdScreen('panel'); } catch {}
  if (ui.shopModal) ui.shopModal.hidden = false;
  if (ui.shopTitle) ui.shopTitle.textContent = kind === 'weapons' ? '🔫 Tienda de Armas' : kind === 'gear' ? '🎒 Tienda de Equipamiento' : '⚙️ Tienda de Mejoras';
  shopTab = kind === 'weapons' ? 'gun1' : kind === 'gear' ? 'explosive' : 'perks';
  renderShop();
  vision.exitLock();
  keys.clear();
  attackHeld = false;
}

function closeShop() {
  shopOpenKind = null;
  try { Boxity.hideAdScreen(); } catch {}
  if (ui.shopModal) ui.shopModal.hidden = true;
}
if (ui.shopClose) ui.shopClose.addEventListener('click', closeShop);

let shopTab = 'gun1';
function renderShop() {
  if (!ui.shopTabs || !ui.shopItems) return;
  const tabs = ui.shopTabs;
  const list = ui.shopItems;
  tabs.innerHTML = '';
  list.innerHTML = '';
  const tabDefs = shopOpenKind === 'weapons'
    ? [['melee', '👊 Lucha'], ['gun1', '🔫 Pistolas'], ['gun2', '🔥 Armas'], ['ammo', '🧰 Munición']]
    : shopOpenKind === 'gear'
      ? [['explosive', '💣 Bombas'], ['heal', '🏥 Curaciones']]
      : [['perks', '⚙️ Mejoras']];
  for (const [key, label] of tabDefs) {
    const btn = document.createElement('button');
    btn.className = 'shop-tab' + (shopTab === key ? ' active' : '');
    btn.textContent = label;
    btn.addEventListener('click', () => {
      shopTab = key;
      renderShop();
    });
    tabs.appendChild(btn);
  }

  const entries = [];
  if (shopOpenKind === 'perks') {
    for (const p of PERKS) entries.push({ kind: 'perk', id: p.id, label: p.name, price: p.price, spec: p });
  } else if (shopOpenKind === 'weapons') {
    if (shopTab === 'ammo') {
      entries.push(
        { kind: 'ammoBuy', id: 'pistol', label: 'Caja Balas de Pistola (+90)', price: 40 },
        { kind: 'ammoBuy', id: 'ak27', label: 'Munición Rifle/Ametralladora (+120)', price: 80 },
        { kind: 'ammoBuy', id: 'shotgun', label: 'Cartuchos de Escopeta (+60)', price: 60 },
        { kind: 'ammoBuy', id: 'sniper', label: 'Balas de Francotirador (+40)', price: 100 }
      );
    } else {
      for (const w of WEAPONS.filter((x) => x.slot === shopTab)) {
        entries.push({ kind: 'weapon', id: w.id, label: w.name, price: w.price, spec: w });
      }
    }
  } else {
    if (shopOpenKind === 'gear' && shopTab === 'explosive' && !profile.bombUnlock) {
      entries.push({ kind: 'bombUnlock', id: 'bombs', label: '💣 Desbloquear Bombas (permanente)', price: 150, spec: { desc: 'Reapareces siempre con bombas recargadas gratis.' } });
    }
    for (const item of ITEMS.filter((x) => x.slot === shopTab)) {
      entries.push({ kind: 'item', id: item.id, label: item.name, price: item.price, spec: item });
    }
  }

  for (const entry of entries) {
    const row = document.createElement('div');
    row.className = 'shop-row';
    const info = document.createElement('div');
    info.className = 'shop-info';
    const nameEl = document.createElement('b');
    nameEl.textContent = entry.label;
    info.appendChild(nameEl);
    if (entry.spec?.desc) {
      const desc = document.createElement('span');
      desc.textContent = entry.spec.desc;
      info.appendChild(desc);
    }
    row.appendChild(info);
    const buy = document.createElement('button');
    buy.className = 'small-button';
    const alreadyOwned = entry.kind === 'weapon' && profile.owned[entry.spec.slot]?.includes(entry.id);
    const alreadyBought = (entry.kind === 'perk' && profile.perks[entry.id]) || (entry.kind === 'bombUnlock' && profile.bombUnlock);
    if (alreadyOwned) {
      buy.textContent = 'Equipar';
      buy.addEventListener('click', () => {
        const slotIdx = ['melee', 'gun1', 'gun2'].indexOf(entry.spec.slot);
        player.slotIdx[entry.spec.slot] = profile.owned[entry.spec.slot].indexOf(entry.id);
        player.activeSlot = slotIdx;
        equipped.id = null;
        equipCurrent();
        closeShop();
      });
    } else if (alreadyBought) {
      buy.textContent = '✓ Comprado';
      buy.disabled = true;
    } else {
      buy.textContent = '$' + entry.price;
      buy.disabled = profile.money < entry.price;
      buy.addEventListener('click', () => buyEntry(entry));
    }
    row.appendChild(buy);
    list.appendChild(row);
  }
}

function buyEntry(entry) {
  if (profile.money < entry.price) {
    sounds.playError();
    return;
  }
  profile.money -= entry.price;
  sounds.playPurchase();
  if (entry.kind === 'weapon') {
    if (!profile.owned[entry.spec.slot].includes(entry.id)) profile.owned[entry.spec.slot].push(entry.id);
    const ammo = ammoState(entry.id);
    if (ammo) ammo.reserve = Math.max(120, ammo.reserve);
    toast('🔓 Compraste ' + entry.label);
  } else if (entry.kind === 'item') {
    profile.items[entry.id] = Math.min(entry.spec.stack ?? 3, (profile.items[entry.id] ?? 0) + 1);
    if (!profile.owned[entry.spec.slot].includes(entry.id)) profile.owned[entry.spec.slot].push(entry.id);
    toast('🎒 ' + entry.label + ' x' + profile.items[entry.id]);
  } else if (entry.kind === 'perk') {
    profile.perks[entry.id] = true;
    if (entry.id === 'vest') {
      player.maxHp = 125;
      player.hp = Math.min(player.maxHp, player.hp + 25);
    }
    toast('⚙️ Perk activado: ' + entry.label);
  } else if (entry.kind === 'bombUnlock') {
    profile.bombUnlock = true;
    profile.items.grenade = ITEM_BY_ID.grenade?.stack ?? 3;
    if (!profile.owned.explosive.includes('grenade')) profile.owned.explosive.push('grenade');
    toast('💣 ¡Bombas desbloqueadas para siempre! Reapareces con ellas recargadas.');
  } else if (entry.kind === 'ammoBuy') {
    const ammo = ammoState(entry.id);
    if (ammo) ammo.reserve = Math.max(120, ammo.reserve + (entry.id === 'ak27' ? 120 : entry.id === 'sniper' ? 40 : entry.id === 'shotgun' ? 60 : 90));
    toast('🧰 Munición comprada');
  }
  queueSave();
  updateHotbar();
  renderShop();
}

function updateHotbar() {
  if (!ui.hotbar) return;
  const slotKeys = SLOT_MAP;
  for (let i = 0; i < slotKeys.length; i++) {
    const el = ui.hotbar.querySelector('[data-slot="' + slotKeys[i] + '"]');
    if (!el) continue;
    el.classList.toggle('active', player.activeSlot === i);
    const countEl = el.querySelector('.slot-count');
    if (slotKeys[i] === 'explosive') countEl.textContent = 'x' + (profile.items[player.activeItem.explosive] ?? 0);
    else if (slotKeys[i] === 'heal') countEl.textContent = 'x' + (profile.items[player.activeItem.heal] ?? 0);
    else countEl.textContent = '';
  }
  const spec = equipped.spec;
  if (equipped.kind === 'gun' && spec?.mag != null) {
    const ammo = ammoState(spec.id);
    if (ui.ammo) ui.ammo.textContent = ammo ? ammo.mag + ' / ' + ammo.reserve : '—';
  } else if (equipped.kind === 'item' && ui.ammo) {
    ui.ammo.textContent = 'x' + (profile.items[equipped.id] ?? 0);
  } else if (ui.ammo) {
    ui.ammo.textContent = '—';
  }
  if (ui.weaponLabel) {
    ui.weaponLabel.textContent = equipped.id ? (WEAPON_BY_ID[equipped.id]?.name ?? ITEM_BY_ID[equipped.id]?.name ?? equipped.id) : 'Puños / Muñequeras';
  }
}

function refreshHud() {
  if (ui.health) ui.health.textContent = Math.round(player.hp) + ' / ' + player.maxHp;
  if (ui.money) ui.money.textContent = '$' + profile.money;
  if (ui.kills) ui.kills.textContent = String(profile.kills);
  if (ui.roomCount) ui.roomCount.textContent = (bots.length + 1 + remotes.size) + '/16';
  updateModeVote();
  if (ui.medkits) ui.medkits.textContent = String(profile.items.medkit ?? 0);
  if (ui.bombs) ui.bombs.textContent = String(profile.items.grenade ?? 0);
  if (fightOpen) {
    const remain = Math.max(0, roundEndsAt - performance.now());
    const m = Math.floor(remain / 60000);
    const s = Math.floor((remain % 60000) / 1000);
    if (ui.roundClock) ui.roundClock.textContent = '⏱ ' + m + ':' + String(s).padStart(2, '0');
    if (remain <= 0) endRound();
  }
  if (mode === 'teams' && fightOpen) {
    const red = bots.filter((b) => b.team === 'red').reduce((a, b) => a + b.roundKills, 0);
    const blue = bots.filter((b) => b.team === 'blue').reduce((a, b) => a + b.roundKills, 0);
    if (ui.teamScore) {
      ui.teamScore.hidden = false;
      ui.teamScore.textContent = '🔴 ' + red + ' vs ' + blue + ' 🔵';
    }
  } else if (ui.teamScore) {
    ui.teamScore.hidden = true;
  }
}

function endRound() {
  fightOpen = false;
  const board = [{ name: 'TÚ (Jugador)', kills: profile.kills, me: true }, ...bots.map((b) => ({ name: b.name, kills: b.roundKills, me: false }))];
  board.sort((a, b) => b.kills - a.kills);
  const prizes = [1000, 500, 250];
  if (ui.podiumList) {
    ui.podiumList.innerHTML = '';
    board.slice(0, 3).forEach((entry, i) => {
      const row = document.createElement('div');
      row.className = 'podium-row place-' + (i + 1);
      row.textContent = ['🥇', '🥈', '🥉'][i] + ' ' + entry.name + ' — ' + entry.kills + ' kills';
      ui.podiumList.appendChild(row);
    });
  }
  board.slice(0, 3).forEach((entry, i) => {
    if (entry.me && prizes[i]) {
      profile.money += prizes[i];
      toast('🏆 Premio: +$' + prizes[i]);
    }
  });
  queueSave();
  if (ui.podium) ui.podium.hidden = false;
  podiumOpen = true;
  hideDeathUI();
  document.body.classList.remove('in-death');
  try { Boxity.showAdScreen('results'); } catch {}
  vision.exitLock();
  try {
    Boxity.submitScore(profile.kills);
    Boxity.reportStats({ kills: profile.kills, money: profile.money, round: 'ended' });
  } catch (err) {
    console.warn('[Boxity]', err);
  }
}

if (ui.podiumNext) ui.podiumNext.addEventListener('click', () => {
  if (ui.podium) ui.podium.hidden = true;
  podiumOpen = false;
  try { Boxity.hideAdScreen(); } catch {}
  for (const bot of bots) bot.roundKills = 0;
  deployToHelicopters();
});

function moveWithCollisions(pos, delta, radius = 0.35, height = 1.7) {
  for (const axis of ['x', 'z', 'y']) {
    pos[axis] += delta[axis];
    for (const col of colliders) {
      if (pos.x + radius > col.min.x && pos.x - radius < col.max.x &&
          pos.z + radius > col.min.z && pos.z - radius < col.max.z &&
          pos.y + height > col.min.y && pos.y < col.max.y) {
        if (axis === 'y') {
          if (delta.y <= 0) {
            pos.y = col.max.y;
            player.vel.y = 0;
            player.grounded = true;
          } else {
            pos.y = col.min.y - height;
            player.vel.y = 0;
          }
        } else if (axis !== 'y' && col.max.y - pos.y <= 0.55 && player.vel.y <= 0.1) {
          pos.y = col.max.y;
          player.vel.y = 0;
          player.grounded = true;
        } else if (delta[axis] > 0) {
          pos[axis] = col.min[axis] - radius;
        } else {
          pos[axis] = col.max[axis] + radius;
        }
      }
    }
  }
}

const touchMove = { active: false, x: 0, y: 0 };

function currentSpawnPlane() {
  if (mode === 'teams') return deployPlanes[player.team === 'blue' ? 'blue' : 'red'];
  return deployPlanes.ffa;
}

function updatePlayer(dt, now) {
  if (player.dying) return;
  // auto-salida del avión de spawn: si ya no estás sobre su piso, zone vuelve a 'town'
  if (player.zone === 'plane' && !player.heli) {
    const P = currentSpawnPlane();
    if (P) {
      const p = playerRoot.position;
      const inside = p.x > P.floor.min.x - 0.7 && p.x < P.floor.max.x + 0.7
        && p.z > P.floor.min.z - 0.7 && p.z < P.floor.max.z + 0.7
        && p.y > P.floor.min.y - 2 && p.y < P.floor.max.y + 3.5;
      if (!inside) {
        player.zone = 'town';
        if (ui.zone) ui.zone.textContent = 'Cayendo al Pueblo';
      }
    }
  }
  if (player.heli) {
    updateHeliRiding(dt, now);
    return;
  }
  const sprint = keys.has('shiftleft') || keys.has('shiftright');
  if (sprint && player.aiming && (keys.has('keyw') || keys.has('keya') || keys.has('keys') || keys.has('keyd'))) player.aiming = false;
  let moveX = 0;
  let moveZ = 0;
  if (keys.has('keyw')) moveZ -= 1;
  if (keys.has('keys')) moveZ += 1;
  if (keys.has('keya')) moveX -= 1;
  if (keys.has('keyd')) moveX += 1;
  if (touchMove.active) {
    moveX += touchMove.x;
    moveZ += touchMove.y;
  }
  const len = Math.hypot(moveX, moveZ);
  if (len > 1) {
    moveX /= len;
    moveZ /= len;
  }

  const sliding = now < mov.slideUntil;
  player.sliding = sliding;
  let speed = (player.crouch ? 2.6 : sprint ? (profile.perks.lightSprint ? 9.4 : 8.4) : 5.2) * (activeAbility?.id === 'speed' && now < activeAbility.until ? 1.5 : 1);
  if (sliding) speed = SLIDE_SPEED;
  if (player.aiming) speed *= 0.6;

  const sin = Math.sin(vision.vision.yaw);
  const cos = Math.cos(vision.vision.yaw);
  const dx = (moveX * cos + moveZ * sin) * speed * dt;
  const dz = (moveZ * cos - moveX * sin) * speed * dt;

  const wasGrounded = player.grounded;
  const fallSpeed = player.vel.y;
  player.grounded = false;
  moveWithCollisions(playerRoot.position, new THREE.Vector3(dx, 0, dz));
  player.vel.y -= GRAVITY * dt;
  if (player.parachuteOpen) player.vel.y = Math.max(player.vel.y, -PARACHUTE_FALL);
  if (keys.has('keye') && !player.grounded && !player.parachuteOpen && playerRoot.position.y < 60 && player.vel.y < -3) {
    player.parachuteOpen = true;
    sounds.playParachuteOpen();
    sounds.stopWind();
    toast('🪂 ¡Paracaídas abierto!');
  }
  moveWithCollisions(playerRoot.position, new THREE.Vector3(0, player.vel.y * dt, 0));
  if (player.grounded && !wasGrounded && fallSpeed < -4) {
    vision.rig.playLand(Math.min(1, -fallSpeed / 16));
  }

  if (playerRoot.position.y < -10) {
    playerRoot.position.copy(SPAWN);
    player.vel.set(0, 0, 0);
  }
  if (player.grounded && player.parachuteOpen) {
    player.parachuteOpen = false;
    toast('🛬 Aterrizaje seguro');
  }
  if (keys.has('space') && player.grounded && !shopOpenKind && !podiumOpen) {
    player.vel.y = 8.6;
    player.crouch = false;
  }

  const moving = len > 0.1 || sliding ? (sprint ? 1 : 0.6) : 0;
  vision.rig.setState({
    moving,
    sprinting: sprint && moving > 0,
    crouch: player.crouch,
    airborne: !player.grounded,
    aiming: player.aiming,
    dying: player.dying,
    slideTilt: sliding ? 1 : 0,
  });
  if (attackHeld && equipped.kind === 'gun' && equipped.spec?.auto) shoot();
}

// ---------- Primera persona: cuerpo local 100% oculto ----------
// El avatar completo del jugador se construye con el outfit oficial de Boxity
// pero permanece INVISIBLE (visible=false en cabeza, accesorios, torso y piernas)
// para que nunca tape la camara. En primera persona solo se ven las 2 manos del
// rig FP (animations.js) pintadas con la skin real del avatar. Los demas jugadores
// y los bots SI se ven completos en tercera persona.
let localBody = null;

async function buildLocalAvatar() {
  if (localBody) playerRoot.remove(localBody);
  let model = null;
  try {
    model = await Boxity.createCharacter(Boxity.getOutfit() ?? null);
  } catch {}
  if (!model || !model.isObject3D) {
    model = makeBlockyAvatar(Boxity.getAppearance() ?? {}, localAvatarSpec?.proportions ?? {});
  } else {
    try {
      applyProportionsHeight(model, localAvatarSpec?.proportions ?? {});
    } catch {}
  }
  model.name = 'localAvatar';
  // CERO cuerpo local visible en FPS: cabeza, accesorios, torso y piernas ocultos
  model.visible = false;
  model.traverse((o) => {
    o.frustumCulled = false;
    o.visible = false;
  });
  playerRoot.add(model);
  localBody = model;
}

function getAimRay() {
  const camPos = camera.getWorldPosition(new THREE.Vector3());
  const camDir = camera.getWorldDirection(new THREE.Vector3());
  let aimPoint = null;
  try {
    const probe = new THREE.Raycaster(camPos, camDir, 0.3, 300);
    probe.camera = camera;
    const hits = probe.intersectObjects(scene.children, true).filter((h) => !isOwnRigPart(h.object) && heliFromObject(h.object) !== player.heli);
    if (hits.length) aimPoint = hits[0].point;
  } catch {}
  if (!aimPoint) aimPoint = camPos.clone().addScaledVector(camDir, 250);
  const origin = playerRoot.position.clone().add(new THREE.Vector3(0, player.crouch ? CROUCH_EYE : EYE_HEIGHT, 0));
  const dir = aimPoint.clone().sub(origin);
  if (dir.lengthSq() < 0.001) dir.copy(camDir);
  dir.normalize();
  return { origin, dir };
}

function botEnemies(bot) {
  const list = [];
  if (!player.dying && player.zone === 'town' && (mode !== 'teams' || player.team !== bot.team)) {
    list.push({ pos: playerRoot.position, isPlayer: true });
  }
  for (const other of bots) {
    if (other === bot || !other.alive || other.zone !== 'town') continue;
    if (mode === 'teams' && other.team === bot.team) continue;
    list.push({ pos: other.pos, isPlayer: false, bot: other });
  }
  return list;
}

const botRay = new THREE.Raycaster();
botRay.camera = camera;
function botHasLOS(from, to) {
  const dir = new THREE.Vector3().subVectors(to, from);
  const dist = dir.length();
  if (dist < 1) return true;
  botRay.set(from, dir.normalize());
  botRay.near = 0.1;
  botRay.far = Math.max(0.2, dist - 0.6);
  return botRay.intersectObject(townGroup, true).length === 0;
}

function nearestCover(bot) {
  let best = null;
  let bestD = Infinity;
  for (const [cx, cz] of BOT_COVER) {
    const wx = TOWN_OFFSET.x + cx;
    const wz = TOWN_OFFSET.z + cz;
    const d = Math.hypot(wx - bot.pos.x, wz - bot.pos.z);
    if (d < bestD) { bestD = d; best = { x: wx, z: wz }; }
  }
  return best;
}

function moveBotAxis(bot, d, axis) {
  if (!d) return;
  const r = 0.4;
  const nx = axis === 'x' ? bot.pos.x + d : bot.pos.x;
  const nz = axis === 'z' ? bot.pos.z + d : bot.pos.z;
  for (const col of colliders) {
    if (nx + r > col.min.x && nx - r < col.max.x && nz + r > col.min.z && nz - r < col.max.z && col.max.y > 0.3 && col.min.y < 1.7) {
      return;
    }
  }
  if (axis === 'x') bot.pos.x = THREE.MathUtils.clamp(nx, TOWN_OFFSET.x - 92, TOWN_OFFSET.x + 92);
  else bot.pos.z = THREE.MathUtils.clamp(nz, TOWN_OFFSET.z - 92, TOWN_OFFSET.z + 92);
}

function throwBotGrenade(bot, now) {
  bot.grenadeCd = now + 9000;
  const mesh = buildItemModel('grenade');
  const from = bot.pos.clone().add(new THREE.Vector3(0, 1.6, 0));
  mesh.position.copy(from);
  scene.add(mesh);
  const to = bot.lastKnown.clone().add(new THREE.Vector3(0, 0.3, 0));
  const dist = from.distanceTo(to);
  const vel = new THREE.Vector3().subVectors(to, from).normalize().multiplyScalar(Math.min(16, 6 + dist * 0.45));
  vel.y = Math.max(4, dist * 0.35);
  projectiles.push({ mesh, kind: 'grenade', vel, bornAt: now, fuse: 2500, done: false, killerBot: bot });
}

function botThink(bot, now) {
  bot.strafe = Math.random() < 0.5 ? 1 : -1;
  const enemies = botEnemies(bot);
  const eye = bot.pos.clone().add(new THREE.Vector3(0, 1.55, 0));
  let best = null;
  let bestD = Infinity;
  for (const e of enemies) {
    const d = bot.pos.distanceTo(e.pos);
    if (d < bestD && d < 65 && botHasLOS(eye, e.pos.clone().add(new THREE.Vector3(0, 1.3, 0)))) {
      bestD = d;
      best = e;
    }
  }
  bot.target = best;
  bot.targetIsPlayer = best ? best.isPlayer : false;
  bot.seesPlayer = Boolean(best);
  if (best) {
    bot.lastKnown.copy(best.pos);
    bot.lastSeenAt = now;
  }
  if (!bot.heli) {
    if (bot.hp < 38 && now > bot.healUntil && (!best || bestD > 9)) {
      bot.healUntil = now + 2600;
      bot.slot = 'heal';
    } else if (bot.slot === 'heal' && now > bot.healUntil) {
      bot.slot = bot.ammo.ak27 > 0 ? 'ak27' : 'pistol';
    }
    if (bot.slot === 'pistol' && bot.ammo.pistol <= 0) {
      bot.slot = 'melee';
      bot.reloadAt = now + 2200;
    }
    if (bot.reloadAt && now >= bot.reloadAt) {
      bot.ammo.ak27 = 30;
      bot.reloadAt = 0;
      if (bot.slot !== 'heal') bot.slot = 'ak27';
    }
    if (!bot.seesPlayer && now - bot.lastSeenAt < 2600 && now >= bot.grenadeCd && bot.pos.distanceTo(bot.lastKnown) < 34) {
      throwBotGrenade(bot, now);
    } else if (best && now >= bot.grenadeCd && Math.random() < 0.25) {
      const clustered = botEnemies(bot).filter((e) => e.pos.distanceTo(best.pos) < 8).length;
      if (clustered >= 2 && bestD > 9) {
        bot.lastKnown.copy(best.pos);
        throwBotGrenade(bot, now);
      }
    }
    if (mode === 'teams' && Math.random() < 0.05) {
      for (const p of padObjs) {
        const h = p.heli;
        if (!h.alive || bot.pos.distanceTo(h.body.position) > 42) continue;
        const seat = h.seats.findIndex((s) => s == null);
        if (seat < 0) continue;
        h.seats[seat] = 1;
        bot.heli = h;
        bot.heliSeat = seat;
        bot.heliUntil = now + 14000 + Math.random() * 10000;
        break;
      }
    }
  }
}

function botShoot(bot, dt, now) {
  const t = bot.target;
  if (!t || !bot.seesPlayer || bot.slot === 'heal') return;
  if (bot.targetIsPlayer) {
    if (player.dying || player.zone !== 'town') { bot.target = null; return; }
  } else if (!t.bot.alive) {
    bot.target = null;
    return;
  }
  const tPos = bot.targetIsPlayer ? playerRoot.position : t.bot.pos;
  const dist = bot.pos.distanceTo(tPos);
  const eye = bot.pos.clone().add(new THREE.Vector3(0, 1.55, 0));
  if (bot.slot === 'melee') {
    if (dist < 2.2 && now >= bot.nextShot) {
      bot.nextShot = now + 650;
      if (dist < 45) sounds.playMelee(false);
      if (bot.targetIsPlayer) damagePlayer(13, bot.pos);
      else damageBot(t.bot, 18, bot);
    }
    return;
  }
  if (now < bot.nextShot) return;
  if (bot.burstLeft <= 0) {
    bot.burstLeft = bot.slot === 'ak27' ? 3 + Math.floor(Math.random() * 4) : 1;
    bot.nextShot = now + (bot.slot === 'ak27' ? 350 + Math.random() * 450 : 500 + Math.random() * 400);
    return;
  }
  bot.nextShot = now + (bot.slot === 'ak27' ? 110 : 320);
  bot.burstLeft--;
  if (bot.ammo[bot.slot] <= 0) { bot.burstLeft = 0; return; }
  const to = tPos.clone().add(new THREE.Vector3(0, 1.3, 0));
  if (!botHasLOS(eye, to)) { bot.seesPlayer = false; return; }
  bot.ammo[bot.slot]--;
  spawnTracer(eye, to, 0xff8866);
  const specId = bot.slot === 'ak27' ? 'ak27' : 'pistol';
  if (dist < 48 && Math.random() < 0.55) sounds.playShot(specId);
  let moving = true;
  if (bot.targetIsPlayer && player.vel) moving = Math.hypot(player.vel.x ?? 0, player.vel.z ?? 0) > 4;
  const accuracy = Math.max(0.15, (1 - dist / 75) * (bot.accuracyMul ?? 1) * (moving ? 0.75 : 1));
  if (Math.random() < accuracy * 0.45) {
    if (bot.targetIsPlayer) damagePlayer(bot.slot === 'ak27' ? 8 : 5, bot.pos);
    else damageBot(t.bot, (bot.slot === 'ak27' ? 8 : 5) * 1.4, bot);
  }
}

function animateBot(bot, dt, now, speed, engaging) {
  const walk = Math.min(1, speed / 4.5);
  bot.walkT += dt * (6 + walk * 8) * Math.max(0.25, walk);
  const sw = Math.sin(bot.walkT) * 0.55 * walk;
  if (bot.legL) bot.legL.rotation.x = sw;
  if (bot.legR) bot.legR.rotation.x = -sw;
  const lerpK = Math.min(1, dt * 8);
  if (bot.armL) bot.armL.rotation.x = THREE.MathUtils.lerp(bot.armL.rotation.x, engaging ? -1.15 : -sw * 0.7, lerpK);
  if (bot.armR) bot.armR.rotation.x = THREE.MathUtils.lerp(bot.armR.rotation.x, engaging ? -1.3 : sw * 0.7, lerpK);
}

function updateBotHeli(bot, dt, now) {
  const h = bot.heli;
  if (!h || !h.alive) {
    if (h && bot.heliSeat >= 0 && bot.heliSeat < h.seats.length) h.seats[bot.heliSeat] = null;
    if (h) bot.pos.set(h.body.position.x, 0.1, h.body.position.z);
    bot.heli = null;
    bot.heliSeat = -1;
    return;
  }
  if (bot.heliSeat === 0) {
    h.engine = 1;
    const dx = playerRoot.position.x - h.body.position.x;
    const dz = playerRoot.position.z - h.body.position.z;
    const dist = Math.hypot(dx, dz) || 1;
    const desiredYaw = Math.atan2(-dx, -dz);
    let dyaw = desiredYaw - h.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    h.yaw += THREE.MathUtils.clamp(dyaw, -1.2 * dt, 1.2 * dt);
    h.speed += ((dist > 25 ? 13 : 0) - h.speed) * Math.min(1, dt * 1.2);
    h.vy += ((22 - h.body.position.y) * 0.4 - h.vy) * Math.min(1, dt * 2);
    const fx = -Math.sin(h.yaw);
    const fz = -Math.cos(h.yaw);
    const bnx = h.body.position.x + fx * h.speed * dt;
    const bnz = h.body.position.z + fz * h.speed * dt;
    if (heliBlockedAt(bnx, h.body.position.y, bnz)) {
      if (Math.abs(h.speed) > 8) damageHeli(h, Math.abs(h.speed) * 1.2);
      h.speed *= -0.25;
    } else {
      h.body.position.x = bnx;
      h.body.position.z = bnz;
    }
    h.body.position.x = THREE.MathUtils.clamp(h.body.position.x, TOWN_OFFSET.x - 92, TOWN_OFFSET.x + 92);
    h.body.position.z = THREE.MathUtils.clamp(h.body.position.z, TOWN_OFFSET.z - 92, TOWN_OFFSET.z + 92);
    h.body.position.y = THREE.MathUtils.clamp(h.body.position.y + h.vy * dt, 2, 60);
    h.tilt.pitch = THREE.MathUtils.lerp(h.tilt.pitch, (-h.speed / 24) * 0.2, Math.min(1, dt * 3));
    h.tilt.roll = THREE.MathUtils.lerp(h.tilt.roll, 0, Math.min(1, dt * 3));
    h.body.rotation.set(h.tilt.pitch, h.yaw, h.tilt.roll, 'YXZ');
  } else {
    h.engine = Math.max(h.engine, 0.6);
  }
  bot.pos.copy(h.body.position).add(heliSeatOffset(h, bot.heliSeat));
  bot.mesh.position.copy(bot.pos);
  bot.mesh.rotation.y = h.yaw + Math.PI;
  if (bot.legL) bot.legL.rotation.x = 0.35;
  if (bot.legR) bot.legR.rotation.x = 0.35;
  if (now >= bot.nextThink) {
    bot.nextThink = now + 500;
    botThink(bot, now);
  }
  if (bot.target && bot.seesPlayer) botShoot(bot, dt, now);
  if (bot.heliSeat !== 0 && now >= bot.heliUntil) {
    h.seats[bot.heliSeat] = null;
    const side = new THREE.Vector3(Math.cos(h.yaw), 0, -Math.sin(h.yaw)).multiplyScalar(4.5);
    bot.pos.set(h.body.position.x + side.x, 0.1, h.body.position.z + side.z);
    bot.heli = null;
    bot.heliSeat = -1;
  }
}

function botAct(bot, dt, now) {
  let moveX = 0;
  let moveZ = 0;
  let engaging = false;
  let speed = 0;
  const healActive = bot.slot === 'heal' && now < bot.healUntil;
  const t = bot.target;
  const tPos = t ? (bot.targetIsPlayer ? playerRoot.position : t.bot.pos) : null;
  if (healActive) {
    const c = nearestCover(bot);
    if (c) {
      const dx = c.x - bot.pos.x;
      const dz = c.z - bot.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 2) { moveX = dx / d; moveZ = dz / d; speed = 5.2; }
    }
  } else if (tPos && bot.seesPlayer) {
    engaging = true;
    const dx = tPos.x - bot.pos.x;
    const dz = tPos.z - bot.pos.z;
    const dist = Math.hypot(dx, dz) || 1;
    bot.yaw = Math.atan2(dx, dz);
    const nx = dx / dist;
    const nz = dz / dist;
    const desired = bot.slot === 'melee' ? (dist > 1.6 ? 5 : 0) : dist > 16 ? 4.6 : dist < 7 ? -2.6 : 0;
    moveX = nx * desired - nz * bot.strafe * 2.4;
    moveZ = nz * desired + nx * bot.strafe * 2.4;
    speed = Math.min(6, Math.hypot(moveX, moveZ));
    if (now - bot.hitAt < 700 && now >= bot.dashCd) {
      bot.dashCd = now + 2600;
      bot.dashUntil = now + 380;
      bot.dashDir = { x: -nz * bot.strafe, z: nx * bot.strafe };
    }
    if (now >= bot.jumpCd && Math.random() < 0.015) {
      bot.jumpCd = now + 1800 + Math.random() * 1600;
      bot.jumpUntil = now + 550;
    }
  } else if (tPos) {
    const dx = tPos.x - bot.pos.x;
    const dz = tPos.z - bot.pos.z;
    const dist = Math.hypot(dx, dz) || 1;
    if (dist > 3) {
      moveX = dx / dist;
      moveZ = dz / dist;
      speed = 5.2;
      bot.yaw = Math.atan2(dx, dz);
    }
  } else {
    bot.yaw += Math.sin(now * 0.0004 + bots.indexOf(bot)) * dt * 0.7;
    moveX = Math.sin(bot.yaw) * 2.2;
    moveZ = Math.cos(bot.yaw) * 2.2;
    speed = 2.2;
  }
  if (bot.dashUntil && now < bot.dashUntil) {
    moveX = bot.dashDir.x * 9;
    moveZ = bot.dashDir.z * 9;
    speed = 9;
  } else {
    bot.dashUntil = 0;
  }
  if (speed > 0.01) {
    const n = Math.max(0.001, Math.hypot(moveX, moveZ));
    const stepLen = Math.min(speed, 6) * (bot.speedMul ?? 1) * dt;
    moveBotAxis(bot, (moveX / n) * stepLen, 'x');
    moveBotAxis(bot, (moveZ / n) * stepLen, 'z');
  }
  bot.pos.y = 0;
  let hopY = 0.1;
  if (bot.jumpUntil && now < bot.jumpUntil) hopY = 0.1 + Math.abs(Math.sin(((bot.jumpUntil - now) / 550) * Math.PI)) * 0.9;
  else bot.jumpUntil = 0;
  bot.mesh.position.set(bot.pos.x, hopY, bot.pos.z);
  bot.mesh.rotation.y = bot.yaw;
  animateBot(bot, dt, now, speed, engaging);
  botShoot(bot, dt, now);
  if (healActive && now >= bot.nextHealTick) {
    bot.nextHealTick = now + 400;
    bot.hp = Math.min(100, bot.hp + 6);
  }
}

function updateBots(dt, now) {
  for (const bot of bots) {
    if (!bot.alive) {
      if (now >= bot.respawnAt) {
        bot.alive = true;
        bot.hp = 100;
        bot.mesh.visible = true;
        bot.zone = 'town';
        bot.heli = null;
        bot.heliSeat = -1;
        bot.ammo = { ak27: 30, pistol: 12 };
        bot.slot = 'ak27';
        bot.burstLeft = 0;
        bot.reloadAt = 0;
        bot.pos.set(TOWN_OFFSET.x + (Math.random() - 0.5) * 90, 0, TOWN_OFFSET.z + (Math.random() - 0.5) * 90);
      }
      continue;
    }
    if (bot.zone === 'plane') {
      if (now >= bot.dropAt) {
        const spot = SIM_TOWN_SPOTS[bots.indexOf(bot) % SIM_TOWN_SPOTS.length];
        bot.pos.set(TOWN_OFFSET.x + spot[0] + (Math.random() - 0.5) * 8, 0, TOWN_OFFSET.z + spot[1] + (Math.random() - 0.5) * 8);
        bot.zone = 'town';
      } else {
        bot.mesh.position.copy(bot.pos);
        continue;
      }
    }
    if (bot.heli) {
      updateBotHeli(bot, dt, now);
      continue;
    }
    if (now >= bot.nextThink) {
      bot.nextThink = now + 350 + Math.random() * 500;
      botThink(bot, now);
    }
    botAct(bot, dt, now);
  }
}

function updateProjectiles(dt, now) {
  for (const proj of projectiles) {
    if (proj.done) continue;
    if (proj.kind === 'c4') {
      if (!proj.stuck) {
        proj.vel.y -= GRAVITY * dt;
        proj.mesh.position.addScaledVector(proj.vel, dt);
        if (proj.mesh.position.y <= 0.1) {
          proj.mesh.position.y = 0.1;
          proj.stuck = true;
        }
      }
      continue;
    }
    if (proj.kind === 'dynamite') {
      if (now - proj.bornAt >= proj.fuse) {
        explode(proj.mesh.position, 100, 8);
        proj.done = true;
        scene.remove(proj.mesh);
      }
      continue;
    }
    proj.vel.y -= GRAVITY * dt;
    proj.mesh.position.addScaledVector(proj.vel, dt);
    proj.mesh.rotation.x += dt * 6;
    if (proj.mesh.position.y <= 0.12 || now - proj.bornAt >= proj.fuse) {
      if (proj.kind === 'molotov') {
        fireZones.push({ pos: proj.mesh.position.clone(), until: now + 5000 });
        spawnParticles(proj.mesh.position, 0xff7733, 18, 4, 0.12, 1);
        sounds.playExplosion();
      } else {
        explode(proj.mesh.position, 110, 7, proj.killerBot ?? null);
      }
      proj.done = true;
      scene.remove(proj.mesh);
    }
  }
  for (let i = projectiles.length - 1; i >= 0; i--) {
    if (projectiles[i].done) projectiles.splice(i, 1);
  }
  for (let i = fireZones.length - 1; i >= 0; i--) {
    const zone = fireZones[i];
    if (now >= zone.until) {
      fireZones.splice(i, 1);
      continue;
    }
    if (Math.random() < dt * 8) spawnParticles(zone.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3, 0.2, (Math.random() - 0.5) * 3)), 0xff7733, 2, 1.5, 0.08, 0.4);
    if (Math.hypot(playerRoot.position.x - zone.pos.x, playerRoot.position.z - zone.pos.z) < 3 && playerRoot.position.y < 2) {
      damagePlayer(14 * dt, zone.pos);
    }
    for (const bot of bots) {
      if (bot.alive && Math.hypot(bot.pos.x - zone.pos.x, bot.pos.z - zone.pos.z) < 3) damageBot(bot, 16 * dt);
    }
  }
}

function updateEffects(dt, now) {
  for (let i = tracers.length - 1; i >= 0; i--) {
    const t = tracers[i];
    t.life -= dt;
    t.line.material.opacity = Math.max(0, t.life / 0.09);
    if (t.life <= 0) {
      scene.remove(t.line);
      t.line.geometry.dispose();
      tracers.splice(i, 1);
    }
  }
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.userData.life -= dt;
    if (p.userData.life <= 0) {
      scene.remove(p);
      parts.splice(i, 1);
      continue;
    }
    p.userData.vel.y -= GRAVITY * 0.4 * dt;
    p.position.addScaledVector(p.userData.vel, dt);
  }
  for (let i = shells.length - 1; i >= 0; i--) {
    const s = shells[i];
    s.userData.life -= dt;
    if (s.userData.life <= 0) {
      scene.remove(s);
      shells.splice(i, 1);
      continue;
    }
    s.userData.vel.y -= GRAVITY * dt;
    s.position.addScaledVector(s.userData.vel, dt);
    s.rotation.x += s.userData.spin.x * dt;
    s.rotation.y += s.userData.spin.y * dt;
  }
  for (const heli of heliRotors) {
    if (heli.seats) heli.engine = Math.max(0, heli.engine - dt * 0.5);
    const spin = heli.seats ? 2 + heli.engine * 28 : 7;
    heli.rotor.rotation.y += dt * spin;
    heli.tailRotor.rotation.x += dt * spin * 1.7;
  }
  for (const heli of flyHelis) syncHeliCollider(heli);
  updateCombatHelis(now);
  for (let i = botDrops.length - 1; i >= 0; i--) {
    const drop = botDrops[i];
    if (performance.now() >= drop.until) {
      scene.remove(drop.mesh);
      botDrops.splice(i, 1);
      continue;
    }
    drop.mesh.rotation.y += dt * 2;
    if (player.zone === 'town' && Math.hypot(playerRoot.position.x - drop.mesh.position.x, playerRoot.position.z - drop.mesh.position.z) < 1.4 && Math.abs(playerRoot.position.y - drop.mesh.position.y) < 2.5) {
      if (drop.kind === 'ammo') {
        const a = ammoState('ak27');
        if (a) a.reserve = Math.min(240, a.reserve + 30);
        toast('📦 Munición recogida (+30 AK-27)');
      } else {
        profile.items.medkit = (profile.items.medkit ?? 0) + 1;
        toast('🧰 Botiquín recogido (+1)');
      }
      sounds.playPurchase();
      updateHotbar();
      scene.remove(drop.mesh);
      botDrops.splice(i, 1);
    }
  }
}

function updateRemotes(dt) {
  for (const [id, remote] of remotes) {
    const t = remoteTargets.get(id);
    if (t) Object.assign(remote.target, t);
    if (remote.target.heli) {
      const { h, seat } = remote.target.heli;
      remote.root.position.copy(h.body.position).add(heliSeatOffset(h, seat));
      remote.root.rotation.y = h.yaw + Math.PI;
      remote.root.scale.y = 1;
      continue;
    }
    remote.root.position.lerp(new THREE.Vector3(remote.target.x, remote.target.y, remote.target.z), Math.min(1, dt * 8));
    const desired = remote.target.yaw + Math.PI;
    const dy = desired - remote.root.rotation.y;
    remote.root.rotation.y += Math.atan2(Math.sin(dy), Math.cos(dy)) * Math.min(1, dt * 8);
    remote.root.scale.y = remote.target.crouch ? 0.7 : 1;
  }
}

const mmCtx = ui.minimap ? ui.minimap.getContext('2d') : null;
function drawMinimap() {
  if (!mmCtx) return;
  const size = ui.minimap.width;
  const scale = size / 210;
  mmCtx.clearRect(0, 0, size, size);
  mmCtx.save();
  const p = playerRoot.position;
  mmCtx.translate(size / 2, size / 2);
  mmCtx.rotate(-vision.vision.yaw);
  const inTown = p.x > 1500;
  if (inTown) {
    const ox = TOWN_OFFSET.x - p.x;
    const oz = TOWN_OFFSET.z - p.z;
    mmCtx.fillStyle = '#6f7d54';
    mmCtx.fillRect((ox - 70) * scale, (oz - 70) * scale, 140 * scale, 140 * scale);
    mmCtx.fillStyle = '#3b3f45';
    for (const c of [-45, 45]) {
      mmCtx.fillRect((ox + c - 6) * scale, (oz - 70) * scale, 12 * scale, 140 * scale);
      mmCtx.fillRect((ox - 70) * scale, (oz + c - 6) * scale, 140 * scale, 12 * scale);
    }
    mmCtx.fillStyle = '#4e7a3a';
    mmCtx.fillRect((ox - 17) * scale, (oz - 17) * scale, 34 * scale, 34 * scale);
    mmCtx.fillStyle = '#2e3338';
    mmCtx.beginPath();
    mmCtx.arc((ox - 8) * scale, (oz + 8) * scale, 6 * scale, 0, Math.PI * 2);
    mmCtx.fill();
  } else {
    const ox = -38 - p.x;
    const oz = 0 - p.z;
    mmCtx.fillStyle = '#9aa2ad';
    mmCtx.fillRect((ox - 20) * scale, (oz - 13) * scale, 40 * scale, 26 * scale);
  }
  const now = performance.now();
  for (const bot of bots) {
    if (!bot.alive || now >= bot.markedUntil) continue;
    mmCtx.fillStyle = isEnemy(bot) ? '#e23b3b' : '#3bd26b';
    mmCtx.beginPath();
    mmCtx.arc((bot.pos.x - p.x) * scale, (bot.pos.z - p.z) * scale, 3, 0, Math.PI * 2);
    mmCtx.fill();
  }
  for (const [, remote] of remotes) {
    if (remote.target.zone !== 'town') continue;
    mmCtx.fillStyle = '#3bd26b';
    mmCtx.beginPath();
    mmCtx.arc((remote.target.x - p.x) * scale, (remote.target.z - p.z) * scale, 3, 0, Math.PI * 2);
    mmCtx.fill();
  }
  if (mode === 'teams' && inTown) {
    for (const pad of padObjs) {
      const hx = pad.heli.pad.x;
      const hz = pad.heli.pad.z;
      mmCtx.fillStyle = pad.id === 'heli-pad-blue' ? '#4d8bff' : '#ff5d3a';
      mmCtx.fillRect((hx - p.x) * scale - 4, (hz - p.z) * scale - 4, 8, 8);
      mmCtx.fillStyle = '#ffffff';
      mmCtx.font = 'bold 7px monospace';
      mmCtx.textAlign = 'center';
      mmCtx.fillText('H', (hx - p.x) * scale, (hz - p.z) * scale + 2.5);
    }
    for (const fh of flyHelis) {
      if (!fh.combat || !fh.alive) continue;
      mmCtx.fillStyle = fh.team === 'red' ? '#ff5d3a' : '#4d8bff';
      mmCtx.beginPath();
      mmCtx.arc((fh.body.position.x - p.x) * scale, (fh.body.position.z - p.z) * scale, 2.5, 0, Math.PI * 2);
      mmCtx.fill();
    }
  }
  if (!inTown) {
    for (const shop of LOBBY_SHOPS) {
      mmCtx.fillStyle = '#' + shop.color.toString(16).padStart(6, '0');
      mmCtx.beginPath();
      mmCtx.arc((shop.x - p.x) * scale, (shop.z - p.z) * scale, 2.5, 0, Math.PI * 2);
      mmCtx.fill();
    }
  }
  mmCtx.restore();
  mmCtx.fillStyle = '#ffffff';
  mmCtx.beginPath();
  mmCtx.moveTo(size / 2, size / 2 - 6);
  mmCtx.lineTo(size / 2 - 4, size / 2 + 5);
  mmCtx.lineTo(size / 2 + 4, size / 2 + 5);
  mmCtx.fill();
}

let hudTimer = 0;
let stateTimer = 0;

function frameUpdate(dt, now) {
  updateDeployCountdown(now);
  if (!podiumOpen && !shopOpenKind) updatePlayer(dt, now);
  updateBots(dt, now);
  updateProjectiles(dt, now);
  updateDoors(dt);
  updateEffects(dt, now);
  updateRemotes(dt);
  updateInteract();
  // Primera persona: la camara SIEMPRE en los ojos, detras de las manos del rig FP
  camera.position.set(0, player.crouch ? CROUCH_EYE : EYE_HEIGHT, -0.22);
  camera.rotation.z = 0;
  vision.update(dt, now);

  hudTimer -= dt;
  if (hudTimer <= 0) {
    hudTimer = 0.15;
    refreshHud();
    updateHotbar();
    drawMinimap();
  }

  stateTimer -= dt;
  if (stateTimer <= 0) {
    stateTimer = 0.12;
    try {
      const heliState = player.heli
        ? (player.heliSeat === 0
            ? { id: player.heli.id, x: player.heli.body.position.x, y: player.heli.body.position.y, z: player.heli.body.position.z, yaw: player.heli.yaw, pitch: player.heli.tilt.pitch, roll: player.heli.tilt.roll, seats: player.heli.seats.map((s) => (s == null ? 0 : 1)) }
            : { id: player.heli.id, seat: player.heliSeat })
        : null;
      Boxity.sendPlayerState({
        x: playerRoot.position.x,
        y: playerRoot.position.y,
        z: playerRoot.position.z,
        yaw: vision.vision.yaw,
        crouch: player.crouch,
        zone: player.zone,
        hp: Math.round(player.hp),
        team: player.team,
        weapon: equipped.id,
        heli: heliState,
        proportions: localAvatarSpec?.proportions ?? null,
      });
    } catch (err) {
      console.warn('[Boxity]', err);
    }
  }

  if (saveTimer > 0) {
    saveTimer -= dt;
    if (saveTimer <= 0) doSave();
  }

  if (camera.parent !== playerRoot) playerRoot.add(camera);
  if (!Number.isFinite(camera.position.x + camera.position.y + camera.position.z)) camera.position.set(0, EYE_HEIGHT, -0.22);
  camera.rotation.z = 0;
  vision.rig.rig.visible = true;
}

let lastTime = performance.now();
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  if (adPlaying) return;
  try {
    frameUpdate(dt, now);
    renderer.render(scene, camera);
  } catch (err) {
    console.warn('[frame]', err);
    try {
      renderer.render(scene, camera);
    } catch {}
  }
}

// ---------- Input ----------
function canControl() {
  return !podiumOpen && !shopOpenKind && !player.dying;
}

function primaryAction(now = performance.now()) {
  if (!canControl()) return;
  if (now < player.reloadUntil || now < player.useUntil) return;
  shoot();
}

function tryInteract() {
  if (!canControl()) return;
  if (!nearInteract) return;
  if (nearInteract.kind === 'jump') {
    launchToTown();
  } else if (nearInteract.kind === 'door') {
    toggleDoor();
  } else if (nearInteract.kind === 'weapons' || nearInteract.kind === 'gear' || nearInteract.kind === 'perks') {
    openShop(nearInteract.kind);
  }
}

function doSlide(now = performance.now()) {
  if (!canControl()) return;
  const sprinting = keys.has('shiftleft') || keys.has('shiftright');
  if (trySlide(mov, now, { grounded: player.grounded, sprinting })) {
    sounds.playSlide();
    vision.rig.playDash(650);
  } else {
    player.crouch = !player.crouch;
  }
}

window.addEventListener('keydown', (event) => {
  const code = event.code.toLowerCase();
  if (code === 'escape') {
    try {
      Boxity.reportEscape();
      Boxity.openMenu();
      Boxity.gameplayStop();
    } catch (err) {
      console.warn('[Boxity] escape', err);
    }
    vision.exitLock();
    keys.clear();
    attackHeld = false;
    player.aiming = false;
    closeShop();
    return;
  }
  if (event.repeat) return;
  if (code === 'space' && ui.podiumNext) {
    if (podiumOpen) {
      ui.podiumNext.click();
      return;
    }
  }
  if (shopOpenKind) {
    if (code === 'keye' || code === 'enter') closeShop();
    return;
  }
  if (podiumOpen) return;
  keys.add(code);
  if (code.startsWith('digit')) {
    const n = Number(code.slice(5));
    if (n >= 1 && n <= 5) cycleSlot(n - 1);
    return;
  }
  switch (code) {
    case 'keye':
      if (nearInteract) {
        tryInteract();
      } else if (equipped.kind === 'gun') {
        player.aiming = !player.aiming;
      }
      break;
    case 'keyf':
      if (player.heli) {
        exitHeli();
        break;
      }
      if (tryBoardHeli()) break;
      if (nearInteract && nearInteract.kind !== 'door' && nearInteract.kind !== 'jump') openShop(nearInteract.kind);
      else toggleDoor();
      break;
    case 'keyr':
      reload();
      break;
    case 'keyc':
      doSlide();
      break;
    case 'keyt':
      vision.rig.playInspect(1800);
      break;
    case 'keyg':
      vision.rig.playCelebrate(1200);
      sounds.playBell();
      break;
    case 'keyq':
      if (!player.heli) {
        attackHeld = true;
        primaryAction();
      }
      break;
    case 'keyb':
      if (projectiles.some((p) => p.kind === 'c4' && !p.done)) detonateC4();
      else toggleSimulate16();
      break;
    case 'keym':
      toggleMuteUi();
      break;
  }
});

window.addEventListener('keyup', (event) => {
  const code = event.code.toLowerCase();
  keys.delete(code);
  if (code === 'keyq') attackHeld = false;
});

window.addEventListener('mousedown', (event) => {
  if (podiumOpen || shopOpenKind) return;
  if (event.target && event.target !== canvas && !canvas.contains(event.target)) {
    const isUi = event.target.closest && event.target.closest('#hud, #shop-modal, #quick-bar, #hotbar, #mode-panel, #podium, #touch-controls');
    if (isUi) return;
  }
  window.focus();
  vision.requestLock();
  if (event.button === 0) {
    attackHeld = true;
    primaryAction();
  } else if (event.button === 2) {
    if (equipped.kind === 'gun') {
      player.aiming = true;
      player.rmbAim = true;
    }
  }
});

window.addEventListener('mouseup', (event) => {
  if (event.button === 0) attackHeld = false;
  if (event.button === 2 && player.rmbAim) {
    player.aiming = false;
    player.rmbAim = false;
  }
});

window.addEventListener('contextmenu', (event) => event.preventDefault());

window.addEventListener('pagehide', () => {
  try {
    Boxity.gameplayEnd?.();
    Boxity.gameplayStop();
  } catch {}
});
window.addEventListener('beforeunload', () => {
  try {
    Boxity.gameplayEnd?.();
    Boxity.gameplayStop();
  } catch {}
});
document.addEventListener('visibilitychange', () => {
  try {
    if (document.hidden) Boxity.gameplayStop();
    else Boxity.gameplayStart();
  } catch {}
});

function toggleMuteUi() {
  const muted = sounds.toggleMuted();
  if (ui.mute) ui.mute.textContent = muted ? '🔇' : '🔊';
}
if (ui.mute) ui.mute.addEventListener('click', toggleMuteUi);

if (ui.hotbar) {
  ui.hotbar.querySelectorAll('[data-slot]').forEach((el) => {
    el.addEventListener('click', () => {
      const order = ['melee', 'gun1', 'gun2', 'explosive', 'heal'];
      const idx = order.indexOf(el.dataset.slot);
      if (idx >= 0) cycleSlot(idx);
    });
  });
}

if (ui.quickBar) {
  ui.quickBar.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const action = btn.dataset.action;
      if (action === 'slide') doSlide();
      else if (action === 'aim') player.aiming = !player.aiming;
      else if (action === 'reload') reload();
      else if (action === 'ability') useAbility();
      else if (action === 'interact') tryInteract();
      else if (action === 'attack') primaryAction();
      else if (action === 'jump') {
        if (player.grounded) player.vel.y = 8.6;
      }
    });
  });
}

// ---------- Mouse wheel slot cycling ----------
window.addEventListener('wheel', (event) => {
  if (!canControl()) return;
  const available = [0, 1, 2, 3, 4].filter((i) => {
    const key = SLOT_MAP[i];
    if (key === 'melee') return true;
    if (key === 'gun1' || key === 'gun2') return (profile.owned[key]?.length ?? 0) > 0;
    return profile.owned[key].some((id) => (profile.items[id] ?? 0) > 0);
  });
  if (available.length < 2) return;
  const idx = available.indexOf(player.activeSlot);
  const cur = idx >= 0 ? idx : 0;
  const next = available[(cur + (event.deltaY > 0 ? 1 : available.length - 1)) % available.length];
  if (next !== player.activeSlot) cycleSlot(next);
}, { passive: true });

// ---------- Touch controls ----------
const touchState = { moveId: null, lookId: null, lx: 0, ly: 0 };
let touchUiShown = false;

function showTouchUi() {
  if (touchUiShown || !ui.touchControls) return;
  touchUiShown = true;
  ui.touchControls.hidden = false;
}

function isSmallTouch() {
  return 'ontouchstart' in window || (navigator.maxTouchPoints ?? 0) > 0;
}

if (isSmallTouch()) showTouchUi();
window.addEventListener('touchstart', showTouchUi, { once: true, passive: true });

const movePad = ui['move-pad'] ?? ui.movePad;
if (movePad) {
  const knob = ui['joy-knob'] ?? ui.joyKnob;
  const radius = 55;
  function setKnob(dx, dy) {
    if (!knob) return;
    knob.style.transform = 'translate(' + (dx * radius) + 'px,' + (dy * radius) + 'px)';
  }
  function handleMove(event) {
    for (const t of event.changedTouches) {
      if (t.identifier === touchState.moveId) {
        const rect = movePad.getBoundingClientRect();
        let dx = (t.clientX - (rect.left + rect.width / 2)) / radius;
        let dy = (t.clientY - (rect.top + rect.height / 2)) / radius;
        const len = Math.hypot(dx, dy);
        if (len > 1) {
          dx /= len;
          dy /= len;
        }
        touchMove.active = true;
        touchMove.x = dx;
        touchMove.y = dy;
        setKnob(dx, dy);
      } else if (t.identifier === touchState.lookId) {
        vision.touchLook(t.clientX - touchState.lx, t.clientY - touchState.ly);
        touchState.lx = t.clientX;
        touchState.ly = t.clientY;
      }
    }
    event.preventDefault();
  }
  function handleStart(event) {
    for (const t of event.changedTouches) {
      const rect = movePad.getBoundingClientRect();
      if (t.clientX >= rect.left - 20 && t.clientX <= rect.right + 20 && t.clientY >= rect.top - 20 && t.clientY <= rect.bottom + 20 && touchState.moveId === null) {
        touchState.moveId = t.identifier;
      } else if (touchState.lookId === null) {
        touchState.lookId = t.identifier;
        touchState.lx = t.clientX;
        touchState.ly = t.clientY;
      }
    }
  }
  function handleEnd(event) {
    for (const t of event.changedTouches) {
      if (t.identifier === touchState.moveId) {
        touchState.moveId = null;
        touchMove.active = false;
        touchMove.x = 0;
        touchMove.y = 0;
        setKnob(0, 0);
      } else if (t.identifier === touchState.lookId) {
        touchState.lookId = null;
      }
    }
  }
  movePad.addEventListener('touchstart', handleStart, { passive: true });
  window.addEventListener('touchmove', handleMove, { passive: false });
  window.addEventListener('touchend', handleEnd);
  window.addEventListener('touchcancel', handleEnd);
}

const fightPad = document.getElementById('fight-pad');
if (fightPad) {
  fightPad.querySelectorAll('button[data-action]').forEach((btn) => {
    const action = btn.dataset.action;
    btn.addEventListener('touchstart', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (action === 'attack') {
        attackHeld = true;
        primaryAction();
      } else if (action === 'jump') {
        keys.add('space');
        setTimeout(() => keys.delete('space'), 120);
      } else if (action === 'interact') tryInteract();
      else if (action === 'aim') player.aiming = !player.aiming;
      else if (action === 'reload') reload();
      else if (action === 'slide') doSlide();
      else if (action === 'ability') useAbility();
      else if (action === 'slot') cycleSlot(player.activeSlot);
      else if (action === 'parachute') player.parachuteOpen = true;
    }, { passive: false });
    btn.addEventListener('touchend', (event) => {
      if (action === 'attack') attackHeld = false;
    });
  });
}

// ---------- Boot ----------
let localAvatarSpec = null;

// --- Layout del HUD fuera de las areas reservadas de Boxity ---
// [{ id: 'toolbar' | 'chat', left, top, width, height }] en CSS px.
let reservedAreas = [];

function pushBelowRects(top, left, right) {
  let t = top;
  for (const r of reservedAreas) {
    const overlapsX = left < r.right && right > r.left;
    const overlapsY = t < r.bottom && t + 170 > r.top;
    if (overlapsX && overlapsY) t = Math.max(t, r.bottom + 10);
  }
  return t;
}

function layoutAroundReserved() {
  if (!reservedAreas.length) {
    ui.hud?.style?.removeProperty('top');
    ui.minimap?.style?.removeProperty('top');
    ui.modePanel?.style?.removeProperty('top');
    return;
  }
  const vw = window.innerWidth;
  const compact = vw <= 720;
  if (ui.hud) {
    const left = compact ? 8 : 14;
    const top = pushBelowRects(compact ? 176 : 180, left, left + 560);
    ui.hud.style.top = 'calc(' + top + 'px + env(safe-area-inset-top, 0px))';
  }
  if (ui.minimap) {
    const size = compact ? 112 : 150;
    const right = vw - (compact ? 8 : 14);
    const top = pushBelowRects(compact ? 156 : 132, right - size, right);
    ui.minimap.style.top = 'calc(' + top + 'px + env(safe-area-inset-top, 0px))';
  }
  // Panel de votacion: tambien fuera de las areas reservadas cuando aparece
  if (ui.modePanel && !ui.modePanel.hidden) {
    const top = pushBelowRects(64, vw / 2 - 190, vw / 2 + 190);
    ui.modePanel.style.top = 'calc(' + top + 'px + env(safe-area-inset-top, 0px))';
  }
}

function applyReservedAreas(areas) {
  reservedAreas = [];
  for (const a of areas ?? []) {
    const left = Number(a?.left ?? a?.x ?? 0);
    const top = Number(a?.top ?? a?.y ?? 0);
    const width = Number(a?.width ?? 0);
    const height = Number(a?.height ?? 0);
    if (width > 0 && height > 0) reservedAreas.push({ left, top, right: left + width, bottom: top + height });
  }
  layoutAroundReserved();
}

window.addEventListener('resize', () => {
  if (reservedAreas.length) layoutAroundReserved();
});

// --- Brazos/manos FP con el avatar real de Boxity (Legion.SDK.avatar) ---
// Piel: textura oficial (getSkinTextureUrlFor) con cara/ropa dibujadas.
// Mangas: color real de la camiseta - la plataforma lo da si lo reporta;
// si no, se muestrea el color dominante (no piel) de la textura oficial.
// Proporciones: getProportions() escalan brazos y manos.
function applyAvatarPalette(spec) {
  if (!spec) return;
  const palette = { ...Boxity.getAppearance() };
  if (spec.skinTextureUrl) palette.skinTexture = spec.skinTextureUrl;
  if (spec.colors?.sleeveColor != null) palette.sleeveColor = spec.colors.sleeveColor;
  if (spec.colors?.gloveColor != null) palette.gloveColor = spec.colors.gloveColor;
  if (spec.proportions) {
    if (spec.proportions.armLength != null) palette.armLength = spec.proportions.armLength;
    if (spec.proportions.shoulderWidth != null) palette.shoulderWidth = spec.proportions.shoulderWidth;
  }
  if (palette.skinColor == null && spec.colors?.skinColor != null) palette.skinColor = spec.colors.skinColor;
  if (palette.shirtColor == null && spec.colors?.shirtColor != null) palette.shirtColor = spec.colors.shirtColor;
  vision.rig.setPalette(palette);
  sampleAvatarShirtColor(spec, palette);
}

function sampleAvatarShirtColor(spec, palette) {
  if (!spec?.skinTextureUrl || spec._shirtSampled || palette.sleeveColor != null) return;
  spec._shirtSampled = true;
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const cnv = document.createElement('canvas');
        cnv.width = 32;
        cnv.height = 32;
        const ctx = cnv.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 32, 32);
        const data = ctx.getImageData(0, 0, 32, 32).data;
        const buckets = new Map();
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 200) continue;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          // descartar tonos de piel: dominante roja con gradiente r>g>b
          const skinLike = r > 90 && r > g && g > b && (r - b) > 18 && (r - b) < 130;
          if (skinLike) continue;
          const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
          buckets.set(key, (buckets.get(key) ?? 0) + 1);
        }
        let best = null, bestN = 0;
        for (const [key, n] of buckets) if (n > bestN) { bestN = n; best = key; }
        if (best != null && bestN > 40) {
          const shirt = (((best >> 8) & 15) * 17 << 16) | (((best >> 4) & 15) * 17 << 8) | ((best & 15) * 17);
          vision.rig.setPalette({ sleeveColor: shirt, shirtColor: shirt });
        }
      } catch {}
    };
    img.src = spec.skinTextureUrl;
  } catch {}
}

function startEngine() {
  if (startEngine.done) return;
  startEngine.done = true;
  player.aiming = false;
  player.rmbAim = false;
  try {
    Boxity.init();
  } catch (err) {
    console.warn('[Boxity] init', err);
  }
  try {
    Boxity.listenPortalSettings((patch) => applyPortalSettings(patch));
  } catch (err) {
    console.warn('[Boxity] settings-listen', err);
  }
  // Areas reservadas de Boxity (toolbar + chat): el HUD nunca queda debajo
  try {
    Boxity.onReservedAreas(applyReservedAreas);
  } catch (err) {
    console.warn('[Boxity] reserved-areas', err);
  }
  try {
    Boxity.defineLeaderboard();
  } catch (err) {
    console.warn('[Boxity] leaderboard', err);
  }
  try {
    Boxity.onAdBreak({
      onStart: () => pauseForAd(),
      onEnd: () => resumeAfterAd(),
    });
  } catch (err) {
    console.warn('[Boxity] ad-break', err);
  }
  try {
    Boxity.declareAdScreens({
      menu: { slots: [{ position: 'top', sizes: ['728x90', '320x50'] }] },
      gameplay: { slots: [{ position: 'bottom', sizes: ['320x50'] }] },
      panel: { slots: [{ position: 'left', sizes: ['160x600', '300x250'] }] },
      results: { slots: [{ position: 'bottom', sizes: ['728x90', '320x50'] }] },
    });
  } catch (err) {
    console.warn('[Boxity] ad-screens', err);
  }
  try {
    Boxity.onPlayerEvent((type, event) => {
      const t = String(type ?? '').toLowerCase();
      if (t === 'play_emote') {
        const kind = typeof event === 'string' ? event : event?.emote ?? event?.name ?? event?.id ?? '';
        const k = String(kind).toLowerCase();
        if (k.includes('inspect') || k.includes('point')) vision.rig.playInspect(1400);
        else vision.rig.playCelebrate(1400);
        sounds.playBell();
      } else if (t === 'respawn_request') {
        respawnPlayer();
      } else if (t === 'pointer_lock_changed') {
        const locked = event?.locked ?? event?.value ?? event?.isLocked;
        if (locked === false) {
          vision.exitLock();
          keys.clear();
          attackHeld = false;
          player.aiming = false;
          try { Boxity.gameplayStop(); } catch {}
        }
      }
    });
  } catch (err) {
    console.warn('[Boxity] player-event', err);
  }
  try {
    Boxity.onAvatarChanged(() => {
      try {
        Boxity.getAvatarSpec().then((spec) => {
          if (!spec) return;
          localAvatarSpec = spec;
          applyAvatarPalette(spec);
          try { buildLocalAvatar(); } catch {}
        }).catch(() => {});
      } catch {}
    });
  } catch (err) {
    console.warn('[Boxity] avatar-changed', err);
  }
  try {
    Boxity.getAvatarSpec().then((spec) => {
      if (!spec) return;
      localAvatarSpec = spec;
      applyAvatarPalette(spec);
      try {
        buildLocalAvatar();
      } catch {}
    }).catch((err) => console.warn('[Boxity] avatar spec', err));
  } catch (err) {
    console.warn('[Boxity] avatar spec', err);
  }
  try {
    sounds.resumeAudio();
  } catch (err) {
    console.warn('[sounds]', err);
  }
  try {
    buildLocalAvatar();
  } catch (err) {
    console.warn('[avatar] local', err);
  }
  try {
    Boxity.gameplayStart();
  } catch (err) {
    console.warn('[Boxity] gameplayStart', err);
  }
  try {
    Boxity.onPlayerJoin((remote) => {
      const id = remote?.id ?? remote?.playerId ?? remote?.userId;
      if (id != null && id !== Boxity.getPlayer()?.id) spawnRemoteAvatar(id, remote);
    });
  } catch (err) {
    console.warn('[Boxity] join', err);
  }
  try {
    Boxity.onPlayerLeave((remote) => {
      const id = remote?.id ?? remote?.playerId ?? remote?.userId;
      if (id != null) removeRemote(id);
    });
  } catch (err) {
    console.warn('[Boxity] leave', err);
  }
  try {
    Boxity.onPlayerState((state) => {
      const entries = Array.isArray(state) ? state : state && typeof state === 'object' ? [state] : [];
      for (const entry of entries) {
        const id = entry.id ?? entry.playerId ?? entry.userId;
        if (id == null || id === Boxity.getPlayer()?.id) continue;
        let remote = remotes.get(id);
        if (!remote) {
          spawnRemoteAvatar(id, entry);
          remote = remotes.get(id);
        }
        if (remote) {
          remote.target.x = entry.x ?? remote.target.x;
          remote.target.y = entry.y ?? remote.target.y;
          remote.target.z = entry.z ?? remote.target.z;
          remote.target.yaw = entry.yaw ?? remote.target.yaw;
          remote.target.crouch = !!entry.crouch;
          remote.target.zone = entry.zone ?? 'lobby';
          if (entry.heli && entry.heli.id) {
            const h = flyHelis.find((fh) => fh.id === entry.heli.id);
            if (h) {
              if (entry.heli.seat != null) {
                remote.target.heli = { h, seat: entry.heli.seat };
              } else if (entry.heli.x != null && (!player.heli || player.heli.id !== h.id)) {
                h.body.position.set(entry.heli.x, entry.heli.y, entry.heli.z);
                h.yaw = entry.heli.yaw ?? h.yaw;
                h.tilt.pitch = entry.heli.pitch ?? 0;
                h.tilt.roll = entry.heli.roll ?? 0;
                h.body.rotation.set(h.tilt.pitch, h.yaw, h.tilt.roll, 'YXZ');
                h.engine = 1;
              }
            }
          } else if (remote.target.heli) {
            remote.target.heli = null;
          }
        }
      }
    });
  } catch (err) {
    console.warn('[Boxity] state', err);
  }
  try {
    Boxity.onMenu((open) => {
      if (open) {
        try { Boxity.showAdScreen('menu'); } catch {}
        vision.exitLock();
        keys.clear();
        attackHeld = false;
        player.aiming = false;
        try { Boxity.gameplayStop(); } catch {}
      } else if (!podiumOpen && !shopOpenKind && !player.dying) {
        try { Boxity.hideAdScreen(); } catch {}
        try { Boxity.gameplayStart(); } catch {}
        vision.requestLock();
      }
    });
  } catch (err) {
    console.warn('[Boxity] menu', err);
  }
  try {
    Boxity.onReset(() => respawnPlayer());
  } catch (err) {
    console.warn('[Boxity] reset', err);
  }
  try {
    Boxity.onRespawnRequest(() => respawnPlayer());
  } catch (err) {
    console.warn('[Boxity] respawn', err);
  }
  try {
    Boxity.onEmote((data) => {
      const kind = typeof data === 'string' ? data : data?.emote ?? data?.name ?? data?.id ?? '';
      const k = String(kind).toLowerCase();
      if (k.includes('inspect') || k.includes('point')) vision.rig.playInspect(1400);
      else vision.rig.playCelebrate(1400);
      sounds.playBell();
    });
  } catch (err) {
    console.warn('[Boxity] emote', err);
  }
  try {
    Boxity.onSettings((settings) => {
      applyPortalSettings(settings);
    });
  } catch (err) {
    console.warn('[Boxity] settings', err);
  }
  try {
    Boxity.loadData('profile').then((saved) => {
      if (!saved) return;
      profile.money = saved.money ?? profile.money;
      profile.kills = saved.kills ?? profile.kills;
      profile.rebirths = saved.rebirths ?? profile.rebirths;
      Object.assign(profile.owned, saved.owned ?? {});
      Object.assign(profile.items, saved.items ?? {});
      Object.assign(profile.ammo, saved.ammo ?? {});
      Object.assign(profile.abilities, saved.abilities ?? {});
      Object.assign(profile.abilityLevels, saved.abilityLevels ?? {});
      Object.assign(profile.perks, saved.perks ?? {});
      profile.bombUnlock = Boolean(saved.bombUnlock);
      if (!profile.bombUnlock) profile.items.grenade = 0;
      if (profile.perks.vest) player.maxHp = 125;
      for (const gunId of Object.keys(profile.ammo)) {
        const st = profile.ammo[gunId];
        if (st) st.reserve = Math.max(120, Number(st.reserve) || 0);
      }
      if (!profile.owned.melee?.length) profile.owned.melee = ['fists'];
      if (!profile.owned.gun1?.length) profile.owned.gun1 = ['pistol'];
      if (!profile.owned.explosive?.length) profile.owned.explosive = ['grenade'];
      if (!profile.owned.heal?.length) profile.owned.heal = ['medkit'];
      if (!profile.owned.gun2?.includes('ak27')) profile.owned.gun2 = ['ak27', ...(profile.owned.gun2 ?? [])];
      if (!profile.owned.melee?.includes('knife')) profile.owned.melee = ['knife', ...(profile.owned.melee ?? [])];
      equipCurrent();
      refreshHud();
      updateHotbar();
    }).catch((err) => console.warn('[Boxity] load', err));
  } catch (err) {
    console.warn('[Boxity] load', err);
  }
  if (!profile.owned.gun2?.length) toast('🎯 Tip: gana $ en el pueblo y compra el AK-27 en la Armería');
  equipCurrent();
  refreshHud();
  updateHotbar();
  if (ui.roomCount) ui.roomCount.textContent = '👥 1/6';
  if (ui.roomStatus) ui.roomStatus.textContent = statusText();
  playerRoot.position.copy(SPAWN);
  vision.vision.yaw = -Math.PI / 2;
  vision.applyLook();
  lastTime = performance.now();
  animate();
}

function hooksSensitivity(value) {
  visionHooks.sensitivity = Math.max(0.2, Math.min(3, Number(value) || 1));
}

function applyPortalSettings(settings) {
  if (!settings || typeof settings !== 'object') return;
  const master = settings.master_volume ?? settings.masterVolume ?? settings.volume;
  if (master != null) sounds.setMasterVolume(Number(master));
  const music = settings.music_volume ?? settings.musicVolume ?? settings.music;
  if (music != null) sounds.setMusicVolume(Number(music));
  const sens = settings.camera_sensitivity ?? settings.cameraSensitivity ?? settings.sensitivity;
  if (sens != null) hooksSensitivity(sens);
  const quality = settings.graphics_quality ?? settings.graphicsQuality ?? settings.quality;
  if (quality != null) applyGraphicsQuality(quality);
}

function applyGraphicsQuality(value) {
  const q = String(value ?? 'high').toLowerCase();
  const ratio = q.includes('low') || q === '0' ? 0.7 : q.includes('med') || q === '1' ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  try {
    renderer.setPixelRatio(ratio);
    renderer.setSize(window.innerWidth, window.innerHeight);
  } catch {}
}

// ---------- Anuncios: pausa del bucle + silencio de audio ----------
const AD_COOLDOWN_MS = 60000;
let adCooldownUntil = 0;
let adPlaying = false;

function pauseForAd() {
  if (adPlaying) return;
  adPlaying = true;
  try { sounds.setAdMuted(true); } catch {}
  try { Boxity.gameplayStop(); } catch {}
  vision.exitLock();
  keys.clear();
  attackHeld = false;
  player.aiming = false;
}

function resumeAfterAd() {
  if (!adPlaying) return;
  adPlaying = false;
  adCooldownUntil = performance.now() + AD_COOLDOWN_MS;
  try { sounds.setAdMuted(false); } catch {}
  try { Boxity.gameplayStart(); } catch {}
}

function isAdCoolingDown() {
  return performance.now() < adCooldownUntil;
}

const shopAdBtn = ui['shop-ad'];
if (shopAdBtn) {
  shopAdBtn.addEventListener('click', async () => {
    if (shopAdBtn.disabled || isAdCoolingDown()) return;
    if (adPlaying) return;
    try {
      if (!Boxity.isRewardedAvailable()) {
        toast('\u274c Anuncio no disponible ahora');
        return;
      }
    } catch {}
    pauseForAd();
    const old = shopAdBtn.textContent;
    shopAdBtn.disabled = true;
    shopAdBtn.textContent = '📺 Cargando anuncio...';
    let rewarded = false;
    try {
      rewarded = await Boxity.showRewardedAd();
    } catch {}
    resumeAfterAd();
    if (rewarded) {
      profile.money += 250;
      queueSave();
      updateHotbar();
      refreshHud();
      sounds.playPurchase();
      toast('📺 ¡+$250 por ver el anuncio!');
    } else {
      toast('❌ Anuncio no disponible ahora');
    }
    shopAdBtn.disabled = false;
    shopAdBtn.textContent = old;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startEngine);
} else {
  startEngine();
}
