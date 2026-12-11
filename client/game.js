import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WEAPONS, WEAPON_BY_ID } from './weapons.js';
import { ITEMS, ITEM_BY_ID } from './items.js';
import * as sounds from './sounds.js';
import { ABILITIES, ABILITY_BY_ID, RARITY_BY_ID, abilityDuration, upgradeCost, MAX_LEVEL } from './abilities.js';
import { createVision } from './vision.js';
import { createMovimientos, trySlide, tryDash, SLIDE_SPEED, DASH_SPEED } from './movimientos.js';
import * as Boxity from './boxity.js';
import './styles.css';

const deathOverlay = document.createElement('div');
deathOverlay.id = 'death-overlay';
document.body.appendChild(deathOverlay);

const canvas = document.querySelector('#world');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bd9ff);
scene.fog = new THREE.Fog(0x9bd9ff, 90, 260);
const camera = new THREE.PerspectiveCamera(76, 1, 0.1, 500);
scene.add(new THREE.HemisphereLight(0xd8f2ff, 0x6a513c, 2.15));
const sunlight = new THREE.DirectionalLight(0xfff3d9, 3.2);
sunlight.position.set(-35, 75, 35);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);
scene.add(sunlight);

const mat = (color, roughness = 0.82) => new THREE.MeshStandardMaterial({ color, roughness });
const box = (parent, size, color, position, options = {}) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat(color));
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = options.receiveShadow ?? true;
  parent.add(mesh);
  return mesh;
};
const floor = (parent, size, color, y) => {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(...size), mat(color));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

const skyGroup = new THREE.Group();
const townGroup = new THREE.Group();
scene.add(skyGroup, townGroup);
floor(skyGroup, [18, 18], 0x4a5560, 65);
box(skyGroup, [18, 1.1, 18], 0x39424e, [0, 64.35, 0]);
// Helicóptero de Despliegue Táctico: la cabina (18x18) es el lobby, con
// compuerta lateral abierta en +x y tiendas dentro.
const heliStripeMat = mat(0x2e6dd8);
box(skyGroup, [18, 3.2, 0.5], 0x39424e, [0, 66.6, -8.9]);
box(skyGroup, [0.5, 3.2, 6.9], 0x39424e, [-8.9, 66.6, -5.45]);
box(skyGroup, [0.5, 3.2, 6.9], 0x39424e, [-8.9, 66.6, 5.45]);
box(skyGroup, [0.5, 0.6, 3.9], 0x39424e, [-8.9, 67.9, 0]);
box(skyGroup, [0.5, 3.2, 6.3], 0x39424e, [8.9, 66.6, -5.75]);
box(skyGroup, [0.5, 3.2, 6.3], 0x39424e, [8.9, 66.6, 5.75]);
box(skyGroup, [18, 0.35, 18], 0x39424e, [0, 68.35, 0]);
box(skyGroup, [13.5, 1.05, 0.14], 0x9fd8ef, [0, 67.15, -8.6]);
box(skyGroup, [0.14, 1.05, 4.3], 0x9fd8ef, [-8.6, 67.15, -4.1]);
box(skyGroup, [0.14, 1.05, 4.3], 0x9fd8ef, [-8.6, 67.15, 4.1]);
box(skyGroup, [0.14, 1.05, 4.2], 0x9fd8ef, [8.6, 67.15, -6.3]);
box(skyGroup, [0.14, 1.05, 4.2], 0x9fd8ef, [8.6, 67.15, 6.3]);
box(skyGroup, [0.6, 4, 0.35], heliStripeMat, [8.9, 66.9, -2.7]);
box(skyGroup, [0.6, 4, 0.35], heliStripeMat, [8.9, 66.9, 2.7]);
box(skyGroup, [0.35, 0.35, 5.4], 0xff5741, [8.9, 68.1, 0]);
box(skyGroup, [0.24, 0.5, 17.4], heliStripeMat, [-9.1, 67.5, 0]);
box(skyGroup, [0.24, 0.5, 6], heliStripeMat, [9.1, 67.5, -5.7]);
box(skyGroup, [0.24, 0.5, 6], heliStripeMat, [9.1, 67.5, 5.7]);
box(skyGroup, [6, 2.3, 2.4], 0x39424e, [0, 66.35, 10.1]);
box(skyGroup, [4.4, 1.15, 0.3], 0x9fd8ef, [0, 66.95, 11.25]);
box(skyGroup, [1.1, 1.1, 12.2], 0x39424e, [0, 66.9, -15.1]);
box(skyGroup, [0.3, 2.7, 1.5], heliStripeMat, [0, 68.1, -20.7]);
box(skyGroup, [0.2, 0.45, 3.6], 0x39424e, [0, 69.1, -20.3]);
for (const side of [-3.7, 3.7]) {
  box(skyGroup, [0.32, 0.32, 13.5], 0x565e69, [side, 63.5, 0.4]);
  box(skyGroup, [0.16, 1.3, 0.16], 0x565e69, [side, 64.2, 3.4]);
  box(skyGroup, [0.16, 1.3, 0.16], 0x565e69, [side, 64.2, -2.6]);
}
box(skyGroup, [0.55, 1.1, 0.55], 0x23282f, [0, 69.05, 0]);
const heliRotorMain = new THREE.Group();
for (let bladeIndex = 0; bladeIndex < 4; bladeIndex += 1) {
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 11.2), mat(0x1d2126));
  const bladeAngle = bladeIndex * Math.PI / 2;
  blade.position.set(Math.sin(bladeAngle) * 5.4, 0, Math.cos(bladeAngle) * 5.4);
  blade.rotation.y = bladeAngle;
  blade.castShadow = true;
  heliRotorMain.add(blade);
}
heliRotorMain.position.set(0, 69.65, 0);
skyGroup.add(heliRotorMain);
const heliRotorTail = new THREE.Group();
for (const tailSide of [-1, 1]) {
  const tailBlade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.28), mat(0x1d2126));
  tailBlade.position.y = tailSide * 1.05;
  heliRotorTail.add(tailBlade);
}
heliRotorTail.position.set(0.62, 67.7, -20.7);
skyGroup.add(heliRotorTail);
function makeHeliShell(accentColor) {
  const shell = new THREE.Group();
  box(shell, [3.4, 2.6, 7.5], 0x39424e, [0, 2.6, 0]);
  box(shell, [2.6, 1.5, 2.1], 0x9fd8ef, [0, 3.35, 4.1]);
  box(shell, [0.8, 0.8, 6.5], 0x39424e, [0, 3.0, -6.2]);
  box(shell, [0.25, 2.2, 1.2], accentColor, [0, 4.3, -9]);
  box(shell, [0.2, 0.45, 3.4], 0x39424e, [0, 5.0, -8.6]);
  box(shell, [0.4, 0.9, 0.4], 0x23282f, [0, 4.35, 0]);
  box(shell, [4.2, 0.5, 0.9], accentColor, [0, 3.3, 0.2]);
  for (const skidSide of [-1.3, 1.3]) {
    box(shell, [0.18, 0.18, 6.2], 0x565e69, [skidSide, 0.95, 0.2]);
    box(shell, [0.14, 1.2, 0.14], 0x565e69, [skidSide, 1.55, 2.1]);
    box(shell, [0.14, 1.2, 0.14], 0x565e69, [skidSide, 1.55, -1.7]);
  }
  const shellMain = new THREE.Group();
  for (let shellBlade = 0; shellBlade < 4; shellBlade += 1) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 8.2), mat(0x1d2126));
    const bladeAngle = shellBlade * Math.PI / 2;
    blade.position.set(Math.sin(bladeAngle) * 4, 0, Math.cos(bladeAngle) * 4);
    blade.rotation.y = bladeAngle;
    shellMain.add(blade);
  }
  shellMain.position.y = 4.95;
  shell.add(shellMain);
  const shellTail = new THREE.Group();
  for (const shellTailSide of [-1, 1]) {
    const shellTailBlade = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.9, 0.24), mat(0x1d2126));
    shellTailBlade.position.y = shellTailSide * 0.9;
    shellTail.add(shellTailBlade);
  }
  shellTail.position.set(0.55, 4.2, -9);
  shell.add(shellTail);
  return { group: shell, main: shellMain, tail: shellTail };
}
const heliBlue = makeHeliShell(0x2e6dd8);
heliBlue.group.position.set(27, 63.7, -6);
heliBlue.group.rotation.y = 0.55;
heliBlue.group.visible = false;
scene.add(heliBlue.group);

function makeCloud(x, y, z, scale = 1) {
  const cloud = new THREE.Group();
  const cloudMaterial = mat(0xf4fcff);
  for (const [px, py, pz, radius] of [
    [0, 0, 0, 2.8], [2.4, 0.2, 0.2, 2.2], [-2.2, 0.1, 0.1, 2.1], [0.8, 1.1, 0, 2.2],
  ]) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 11), cloudMaterial);
    puff.position.set(px, py, pz);
    cloud.add(puff);
  }
  cloud.position.set(x, y, z);
  cloud.scale.setScalar(scale);
  skyGroup.add(cloud);
}
for (let i = 0; i < 17; i += 1) {
  const angle = i * Math.PI * 2 / 17;
  makeCloud(Math.cos(angle) * 47, 49 + (i % 3) * 3, Math.sin(angle) * 47, 1.7);
}

// Training bag and its simple padded stand.
box(skyGroup, [0.32, 0.32, 0.32], 0x444851, [-32, 65.16, 6]);
const bag = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 1.85, 16), mat(0x913a38));
bag.position.set(-32, 66.15, 6);
bag.castShadow = true;
skyGroup.add(bag);
const bagTop = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 10), mat(0x913a38));
bagTop.position.set(-32, 67.05, 6);
skyGroup.add(bagTop);
box(skyGroup, [1, 0.12, 0.12], 0x777b83, [-32, 67.17, 6]);

const SKY_SHOPS = [
  { shop: 'guns', x: -46, z: -7, accent: '#7ec8ff', title: '🏪 ARMERÍA' },
  { shop: 'supplies', x: -38, z: -7, accent: '#7dffbd', title: '🎒 EQUIPAMIENTOS' },
];

function makeSignTexture(title, accent) {
  const sign = document.createElement('canvas');
  sign.width = 512;
  sign.height = 160;
  const ctx = sign.getContext('2d');
  ctx.fillStyle = '#101827';
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 144);
  ctx.textAlign = 'center';
  let size = 46;
  ctx.font = `bold ${size}px Inter, sans-serif`;
  while (ctx.measureText(title).width > 470 && size > 22) {
    size -= 4;
    ctx.font = `bold ${size}px Inter, sans-serif`;
  }
  ctx.fillStyle = accent;
  ctx.fillText(title, 256, 72);
  ctx.fillStyle = '#ffd875';
  ctx.font = 'bold 34px Inter, sans-serif';
  ctx.fillText('[E] Abrir tienda', 256, 126);
  const texture = new THREE.CanvasTexture(sign);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

for (const stall of SKY_SHOPS) {
  const group = new THREE.Group();
  box(group, [2.9, 1.0, 1.9], 0x5d6b52, [0, 0.5, 0]);
  box(group, [2.9, 1.0, 1.9], 0x66755a, [0, 1.5, 0]);
  box(group, [2.7, 0.9, 1.7], 0x55634b, [0, 2.45, 0]);
  for (const [cornerX, cornerZ] of [[-1.2, -0.7], [1.2, -0.7], [-1.2, 0.7], [1.2, 0.7]]) {
    box(group, [0.16, 0.16, 0.16], 0x2f3628, [cornerX, 2.98, cornerZ]);
  }
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 1),
    new THREE.MeshBasicMaterial({ map: makeSignTexture(stall.title, stall.accent), side: THREE.DoubleSide }),
  );
  sign.position.set(0, 3.55, 0.1);
  sign.rotation.x = -0.22;
  group.add(sign);
  group.position.set(stall.x, 65, stall.z);
  skyGroup.add(group);
}

// Barandales sólidos alrededor del Lobby en el Cielo.
for (const [rx, rz, rw, rd] of [[0, -8.85, 18, 0.24], [0, 8.85, 18, 0.24], [-8.85, -5.45, 0.24, 6.9], [-8.85, 5.45, 0.24, 6.9], [8.85, 0, 0.24, 18]]) {
  box(skyGroup, [rw, 0.22, rd], 0xd7e9f5, [rx, 66.05, rz]);
  box(skyGroup, [rw, 0.18, rd], 0xbfd9ea, [rx, 65.55, rz]);
  box(skyGroup, [rw, 0.85, rd], 0xf2f8fc, [rx, 65.85, rz]);
}

// Lobby amplio del Cielo en el extremo opuesto del mapa, conectado a la
// compuerta del helicóptero por una pasarela sólida.
const lobbyPlatform = new THREE.Group();
skyGroup.add(lobbyPlatform);
const lobbyFloorMesh = floor(lobbyPlatform, [40, 26], 0x4a5560, 65);
lobbyFloorMesh.position.x = -38;
box(lobbyPlatform, [40, 1.1, 26], 0x39424e, [-38, 64.35, 0]);
box(lobbyPlatform, [40, 0.35, 26], 0x39424e, [-38, 68.35, 0]);
box(lobbyPlatform, [0.3, 1.05, 26], 0xf2f8fc, [-57.85, 65.85, 0]);
box(lobbyPlatform, [40, 1.05, 0.3], 0xf2f8fc, [-38, 65.85, -12.85]);
box(lobbyPlatform, [40, 1.05, 0.3], 0xf2f8fc, [-38, 65.85, 12.85]);
box(lobbyPlatform, [0.3, 1.05, 13.5], 0xf2f8fc, [-18.15, 65.85, -6.25]);
box(lobbyPlatform, [0.3, 1.05, 13.5], 0xf2f8fc, [-18.15, 65.85, 6.25]);
const walkwayFloorMesh = floor(lobbyPlatform, [10, 12], 0x454f5a, 65);
walkwayFloorMesh.position.x = -13.5;
box(lobbyPlatform, [10, 1.1, 12], 0x39424e, [-13.5, 64.35, 0]);
box(lobbyPlatform, [10, 0.9, 0.3], 0xf2f8fc, [-13.5, 65.85, -6.15]);
box(lobbyPlatform, [10, 0.9, 0.3], 0xf2f8fc, [-13.5, 65.85, 6.15]);
// Mallas siempre visibles desde cualquier ángulo.
skyGroup.traverse((obj) => { obj.frustumCulled = false; });
heliBlue.group.traverse((obj) => { obj.frustumCulled = false; });

const sharedMats = new Map();
function sharedMat(color, options = {}) {
  const key = `${color}|${options.transparent ? 1 : 0}|${options.opacity ?? 1}|${options.roughness ?? 0.82}|${options.metalness ?? 0.15}`;
  if (!sharedMats.has(key)) {
    sharedMats.set(key, new THREE.MeshStandardMaterial({
      color,
      roughness: options.roughness ?? 0.82,
      metalness: options.metalness ?? 0.15,
      transparent: Boolean(options.transparent),
      opacity: options.opacity ?? 1,
    }));
  }
  return sharedMats.get(key);
}
function part(parent, size, color, position, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), sharedMat(color, options));
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? false;
  mesh.receiveShadow = options.receiveShadow ?? true;
  parent.add(mesh);
  return mesh;
}
function cyl(parent, radiusTop, radiusBottom, height, color, position, options = {}) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, options.segments ?? 10), sharedMat(color, options));
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function sph(parent, radius, color, position, options = {}) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, options.segments ?? 9, Math.max(6, (options.segments ?? 9) - 2)), sharedMat(color, options));
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

// Colorful town center and street-fight ring.
floor(townGroup, [200, 200], 0x69b862, 0);
box(townGroup, [20, 0.14, 20], 0xe9d296, [0, 0.07, 0]);
for (const [x, z] of [[-13, 0], [13, 0], [0, -13], [0, 13]]) {
  box(townGroup, [5, 0.1, 5], 0xd3c099, [x, 0.08, z]);
}

// Ring callejero: tarima, lona con logo, faldones, 4 postes metálicos,
// protectores esquineros, tensores, 3 niveles de cuerdas, escalera metálica,
// campanario y torres de reflectores.
const ring = new THREE.Group();
ring.position.set(0, 0, -25);
part(ring, [11.6, 0.5, 11.6], 0x7a4a24, [0, 0.25, 0], { castShadow: true });
part(ring, [11, 0.12, 11], 0xe6d7bd, [0, 0.56, 0], { castShadow: true });
part(ring, [2.6, 0.03, 2.6], 0xc23b3b, [0, 0.63, 0]);
part(ring, [1.5, 0.03, 1.5], 0x2e3338, [0, 0.64, 0]);
for (const [fx, fz, fw, fd] of [[0, 5.42, 11, 0.36], [0, -5.42, 11, 0.36], [5.42, 0, 0.36, 11], [-5.42, 0, 0.36, 11]]) {
  part(ring, [fw, 0.56, fd], 0xb34b46, [fx, 0.28, fz], { castShadow: true });
}
const postPositions = [[-5.2, -5.2], [5.2, -5.2], [-5.2, 5.2], [5.2, 5.2]];
for (const [px, pz] of postPositions) {
  part(ring, [0.34, 2.6, 0.34], 0xc94343, [px, 1.86, pz], { castShadow: true });
  part(ring, [0.46, 0.16, 0.46], 0x8f2f2f, [px, 3.2, pz]);
  for (const py of [1.06, 1.66, 2.26]) part(ring, [0.42, 0.3, 0.42], 0x27418f, [px, py, pz]);
}
for (const py of [1.05, 1.65, 2.25]) {
  for (const z of [-5.2, 5.2]) part(ring, [10.4, 0.075, 0.075], 0xe9d8bd, [0, py, z]);
  for (const x of [-5.2, 5.2]) part(ring, [0.075, 0.075, 10.4], 0xe9d8bd, [x, py, 0]);
}
for (const [px, pz] of postPositions) {
  part(ring, [0.1, 0.1, 0.26], 0xd7dde3, [px, 1.66, pz + 0.26]);
  part(ring, [0.26, 0.1, 0.1], 0xd7dde3, [px + 0.26, 1.66, pz]);
}
part(ring, [0.1, 1.0, 0.1], 0x6f7379, [6.3, 0.5, 6.26]);
part(ring, [0.1, 1.0, 0.1], 0x6f7379, [7.3, 0.5, 6.26]);
for (let s = 0; s < 4; s += 1) part(ring, [0.9, 0.06, 0.12], 0x9aa1a8, [6.8, 0.15 + s * 0.15, 6.5 - s * 0.16]);
part(ring, [0.14, 1.1, 0.14], 0x3c4048, [-5.2, 3.7, -5.2]);
part(ring, [0.5, 0.34, 0.5], 0xffd24b, [-5.2, 4.4, -5.2]);
part(ring, [0.2, 0.1, 0.2], 0x2e3338, [-5.2, 4.62, -5.2]);
for (const tx of [-8.6, 8.6]) {
  part(ring, [0.18, 4.6, 0.18], 0x4a4f57, [tx, 2.3, 5.2], { castShadow: true });
  part(ring, [1.5, 0.09, 0.09], 0x4a4f57, [tx + (tx < 0 ? 0.7 : -0.7), 4.5, 5.2]);
  part(ring, [0.56, 0.3, 0.42], 0x2b2f34, [tx + (tx < 0 ? 1.35 : -1.35), 4.4, 5.2]);
  part(ring, [0.4, 0.2, 0.06], 0xfff3c4, [tx + (tx < 0 ? 1.35 : -1.35), 4.4, 5.44]);
}
townGroup.add(ring);

// Parque: fuente escalonada con chorros, caminos adoquinados, setos y bancas
// con patas de hierro y listones de madera.
const park = new THREE.Group();
park.position.set(0, 0, 12);
part(park, [3.2, 0.35, 3.2], 0x9aa1a8, [0, 0.17, 0], { castShadow: true });
cyl(park, 1.25, 1.35, 0.5, 0xb8bec5, [0, 0.55, 0], { segments: 14 });
cyl(park, 1.1, 1.1, 0.12, 0x49b8e6, [0, 0.78, 0], { transparent: true, opacity: 0.7, roughness: 0.2, segments: 14 });
cyl(park, 0.16, 0.2, 1.1, 0xb8bec5, [0, 1.2, 0], { segments: 10 });
cyl(park, 0.62, 0.68, 0.22, 0xb8bec5, [0, 1.8, 0], { segments: 14 });
cyl(park, 0.5, 0.5, 0.1, 0x49b8e6, [0, 1.94, 0], { transparent: true, opacity: 0.7, roughness: 0.2, segments: 14 });
for (let j = 0; j < 3; j += 1) {
  const jet = cyl(park, 0.035, 0.035, 0.5, 0x9bd9ff, [Math.cos(j * 2.1) * 0.18, 2.2, Math.sin(j * 2.1) * 0.18], { segments: 6 });
  jet.rotation.x = Math.cos(j * 2.1) * 0.25;
  jet.rotation.z = Math.sin(j * 2.1) * 0.25;
}
for (let t = 0; t < 8; t += 1) {
  part(park, [1.5, 0.07, 1.05], t % 2 ? 0xa8adb3 : 0x9aa1a8, [Math.sin(t * 1.7) * 2.6, 0.04, 3.4 + t * 1.35]);
}
for (const [hx, hz, hs] of [[-2.6, -1.4, 1.7], [2.6, -1.4, 1.7], [-2.6, 1.6, 1.7], [2.6, 1.6, 1.7], [0, 2.6, 2.2], [0, -2.6, 2.2]]) {
  part(park, [hs, 0.66, 0.5], 0x3f7d44, [hx, 0.33, hz], { castShadow: true });
}
for (const benchX of [-4.6, 4.6]) {
  part(park, [0.09, 0.44, 0.55], 0x2b2f34, [benchX - 0.6, 0.22, 0]);
  part(park, [0.09, 0.44, 0.55], 0x2b2f34, [benchX + 0.6, 0.22, 0]);
  part(park, [1.7, 0.06, 0.16], 0x9c6b3d, [benchX, 0.45, -0.14]);
  part(park, [1.7, 0.06, 0.16], 0x9c6b3d, [benchX, 0.45, 0.02]);
  part(park, [1.7, 0.06, 0.16], 0x9c6b3d, [benchX, 0.45, 0.18]);
  part(park, [1.7, 0.16, 0.06], 0x9c6b3d, [benchX, 0.72, -0.24]);
  part(park, [1.7, 0.16, 0.06], 0x9c6b3d, [benchX, 0.92, -0.24]);
}
townGroup.add(park);

// Árboles con raíces expuestas, tronco nudoso, ramas, capas de follaje y frutos.
for (const [tx, tz, treeScale] of [[-10, 16, 1], [10, 19, 1.15], [-14, -2, 0.95]]) {
  const tree = new THREE.Group();
  tree.position.set(tx, 0, tz);
  tree.scale.setScalar(treeScale);
  part(tree, [0.3, 0.22, 0.5], 0x5c4028, [-0.18, 0.08, 0.1]);
  part(tree, [0.5, 0.22, 0.3], 0x5c4028, [0.16, 0.08, -0.12]);
  cyl(tree, 0.24, 0.34, 1.5, 0x6b4a2f, [0, 0.95, 0], { segments: 8, castShadow: true });
  cyl(tree, 0.18, 0.26, 1.3, 0x6b4a2f, [0.07, 2.2, 0.05], { segments: 8, castShadow: true });
  sph(tree, 0.16, 0x5c4028, [-0.2, 1.5, 0.14], { segments: 8 });
  const branchA = part(tree, [1.5, 0.14, 0.14], 0x6b4a2f, [0.5, 2.9, 0.1]);
  branchA.rotation.z = -0.5;
  const branchB = part(tree, [0.14, 0.14, 1.2], 0x6b4a2f, [-0.35, 2.7, -0.1]);
  branchB.rotation.x = 0.45;
  const branchC = part(tree, [0.9, 0.12, 0.12], 0x6b4a2f, [0.9, 3.3, 0.15]);
  branchC.rotation.z = -0.8;
  sph(tree, 1.15, 0x3f8f4a, [0.1, 3.7, 0], { segments: 10, castShadow: true });
  sph(tree, 0.85, 0x4da35a, [-0.75, 3.3, 0.2], { segments: 9 });
  sph(tree, 0.8, 0x357a41, [0.75, 3.25, -0.15], { segments: 9 });
  sph(tree, 0.5, 0x4da35a, [0.15, 4.4, 0.1], { segments: 8 });
  sph(tree, 0.09, 0xe8595a, [-0.5, 3.1, 0.45], { segments: 6 });
  sph(tree, 0.09, 0xf2b134, [0.85, 3.5, 0.4], { segments: 6 });
  townGroup.add(tree);
}

// Faroles coloniales: pedestal, columna estriada, ménsula, linterna de 4
// cristales, techito y foco cálido.
for (const [lx, lz] of [[-8, 8], [8, 8], [-8, -8], [8, -8]]) {
  const lamp = new THREE.Group();
  lamp.position.set(lx, 0, lz);
  cyl(lamp, 0.3, 0.4, 0.5, 0x3c4048, [0, 0.25, 0], { segments: 10 });
  cyl(lamp, 0.09, 0.13, 2.6, 0x2b2f34, [0, 1.75, 0], { segments: 10, castShadow: true });
  part(lamp, [0.44, 0.07, 0.16], 0x2b2f34, [0.22, 2.95, 0]);
  part(lamp, [0.4, 0.4, 0.4], 0x1d2126, [0, 3.25, 0]);
  for (const [gx, gz] of [[0.14, 0], [-0.14, 0], [0, 0.14], [0, -0.14]]) {
    part(lamp, [0.2, 0.3, 0.02], 0xffe9a8, [gx, 3.25, gz], { transparent: true, opacity: 0.85, roughness: 0.3 });
  }
  const cap = cyl(lamp, 0.02, 0.3, 0.24, 0x1d2126, [0, 3.56, 0], { segments: 4 });
  cap.rotation.y = Math.PI / 4;
  const bulb = sph(lamp, 0.07, 0xfff3c4, [0, 3.22, 0], { segments: 8 });
  bulb.material = new THREE.MeshBasicMaterial({ color: 0xffe9a8 });
  townGroup.add(lamp);
}

// Casas ultra detalladas (~50 piezas c/u): zócalo de piedra, columnas de
// esquina, puerta doble con marco y manijas, 6 ventanas con marco, cristal,
// alféizar y persianas, balcón con barrotes, cornisa, techo con pretil,
// chimenea con ladrillos, escalera exterior peldaño por peldaño con
// pasamanos y cartel colgante.
const houses = [];
const houseColors = [0xff8a66, 0xf4ca62, 0x69a9e8, 0xc18ae0, 0x74c894, 0xf28faf];
const glassMat = { transparent: true, opacity: 0.6, roughness: 0.15, metalness: 0.4 };
function addWindow(house, px, pz, rotY, shutters) {
  const win = new THREE.Group();
  part(win, [0.95, 0.95, 0.1], 0xf3e6cf, [0, 0, 0]);
  part(win, [0.72, 0.72, 0.06], 0x9be2f3, [0, 0, 0.05], glassMat);
  part(win, [1.14, 0.1, 0.16], 0xcfc3ab, [0, -0.56, 0.06]);
  if (shutters) {
    part(win, [0.28, 0.82, 0.05], 0x713a20, [-0.66, 0, 0.05]);
    part(win, [0.28, 0.82, 0.05], 0x713a20, [0.66, 0, 0.05]);
  }
  win.position.set(px, 2.45, pz);
  win.rotation.y = rotY;
  house.add(win);
}
for (let i = 0; i < 16; i += 1) {
  const angle = i * Math.PI * 2 / 16;
  const x = Math.cos(angle) * 42;
  const z = Math.sin(angle) * 42;
  const width = i % 3 === 0 ? 9 : 7;
  const depth = i % 3 === 0 ? 8 : 7;
  const height = 3.5 + (i % 3) * 0.25;
  const house = new THREE.Group();
  const roofHeight = height + 0.55;

  part(house, [width + 0.35, 0.5, depth + 0.35], 0x8f8b84, [0, 0.25, 0], { castShadow: true });
  part(house, [width, height, depth], houseColors[i % houseColors.length], [0, height / 2 + 0.5, 0], { castShadow: true });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    part(house, [0.3, height, 0.3], 0xf3e6cf, [sx * (width / 2 - 0.15), height / 2 + 0.5, sz * (depth / 2 - 0.15)], { castShadow: true });
  }

  const doorZ = depth / 2 + 0.03;
  part(house, [1.56, 2.34, 0.14], 0x6d4423, [0, 1.5, doorZ], { castShadow: true });
  part(house, [0.68, 2.12, 0.1], 0x8a5a2b, [-0.37, 1.45, doorZ + 0.05]);
  part(house, [0.68, 2.12, 0.1], 0x8a5a2b, [0.37, 1.45, doorZ + 0.05]);
  part(house, [0.06, 0.22, 0.06], 0xffd24b, [-0.13, 1.4, doorZ + 0.13]);
  part(house, [0.06, 0.22, 0.06], 0xffd24b, [0.13, 1.4, doorZ + 0.13]);
  part(house, [2.1, 0.16, 1.1], 0xb0a08a, [0, 0.58, doorZ + 0.55], { castShadow: true });

  addWindow(house, -width * 0.31, depth / 2 + 0.06, 0, true);
  addWindow(house, width * 0.31, depth / 2 + 0.06, 0, true);
  addWindow(house, width / 2 + 0.06, depth * 0.2, -Math.PI / 2, false);
  addWindow(house, width / 2 + 0.06, -depth * 0.2, -Math.PI / 2, false);
  addWindow(house, -width / 2 - 0.06, depth * 0.2, Math.PI / 2, false);
  addWindow(house, 0, -depth / 2 - 0.06, Math.PI, false);

  if (i % 3 === 0) {
    part(house, [1.7, 0.1, 0.9], 0x8a6238, [width * 0.31, 1.85, depth / 2 + 0.45], { castShadow: true });
    for (let b = 0; b < 3; b += 1) {
      part(house, [0.05, 0.4, 0.05], 0x3c4048, [width * 0.31 - 0.7 + b * 0.7, 2.1, depth / 2 + 0.86]);
    }
  }

  part(house, [width + 0.5, 0.14, depth + 0.5], 0x9c5f4a, [0, roofHeight - 0.07, 0], { castShadow: true });
  for (const [bx, bz, bw, bd] of [
    [0, (depth + 0.5) / 2 - 0.09, width + 0.5, 0.18],
    [0, -((depth + 0.5) / 2 - 0.09), width + 0.5, 0.18],
    [(width + 0.5) / 2 - 0.09, 0, 0.18, depth + 0.5],
    [-((width + 0.5) / 2 - 0.09), 0, 0.18, depth + 0.5],
  ]) part(house, [bw, 0.34, bd], 0x854447, [bx, roofHeight + 0.14, bz]);

  part(house, [0.66, 1.15, 0.66], 0xa1503f, [width * 0.24, roofHeight + 0.5, -depth * 0.18], { castShadow: true });
  part(house, [0.8, 0.14, 0.8], 0x6e3b2e, [width * 0.24, roofHeight + 1.1, -depth * 0.18]);
  part(house, [0.16, 0.16, 0.5], 0x7d4a3a, [width * 0.24, roofHeight + 0.72, -depth * 0.18 - 0.4]);

  const stairLength = 4;
  const stairStart = depth / 2 + 0.05;
  for (let step = 0; step < 5; step += 1) {
    const stepHeight = roofHeight * (5 - step) / 5;
    const stepZ = stairStart + (step + 0.5) * stairLength / 5;
    part(house, [2.1, stepHeight, stairLength / 5 + 0.04], 0xb68b60, [0, stepHeight / 2, stepZ], { castShadow: step === 0 });
  }
  for (const side of [-1, 1]) {
    part(house, [0.08, 0.08, stairLength], 0x5c342c, [side * 1.0, roofHeight * 0.5 + 0.45, stairStart + stairLength / 2]);
  }

  part(house, [0.1, 0.5, 0.1], 0x3c4048, [-width * 0.31, 2.75, depth / 2 + 0.62]);
  part(house, [0.6, 0.42, 0.05], 0x2e3338, [-width * 0.31, 2.52, depth / 2 + 0.66]);

  house.position.set(x, 0, z);
  house.rotation.y = -angle;
  townGroup.add(house);
  houses.push({ x, z, angle, width, depth, roofHeight, stairLength });
}

// Melee weapons can be found around the plaza, the ring and rooftops.
const spawnableWeapons = WEAPONS.filter((weapon) => weapon.type === 'melee' && weapon.id !== 'fists');
for (let i = 0; i < spawnableWeapons.length; i += 1) {
  const angle = i * Math.PI * 2 / spawnableWeapons.length;
  const weapon = spawnableWeapons[i];
  const mesh = weapon.createMesh();
  mesh.scale.setScalar(0.85);
  mesh.position.set(Math.cos(angle) * 15, 0.65, Math.sin(angle) * 15 - 5);
  mesh.rotation.y = angle;
  mesh.userData.weaponId = weapon.id;
  townGroup.add(mesh);
  const marker = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20), mat(0xffd75e));
  marker.position.set(mesh.position.x, 0.05, mesh.position.z);
  townGroup.add(marker);
}

const propTops = [];

function floorAt(x, z) {
  let height = 0;
  for (const house of houses) {
    const dx = x - house.x;
    const dz = z - house.z;
    const cos = Math.cos(house.angle);
    const sin = Math.sin(house.angle);
    const localX = dx * cos + dz * sin;
    const localZ = -dx * sin + dz * cos;
    if (Math.abs(localX) <= house.width / 2 && Math.abs(localZ) <= house.depth / 2) {
      height = Math.max(height, house.roofHeight);
    }
    const stairStart = house.depth / 2 + 0.05;
    const stairEnd = stairStart + house.stairLength;
    if (Math.abs(localX) < 1.15 && localZ >= stairStart && localZ <= stairEnd) {
      const progress = (localZ - stairStart) / house.stairLength;
      height = Math.max(height, house.roofHeight * (1 - progress));
    }
  }
  if (Math.abs(x) < 5.8 && z <= -19.2 && z >= -30.8) height = Math.max(height, 0.6);
  if (Math.abs(x) > 6.2 && Math.abs(x) < 7.4 && z < -17.6 && z >= -19.2) {
    height = Math.max(height, 0.6 * Math.min(1, (-17.6 - z) / 1.6));
  }
  for (const prop of propTops) {
    if (Math.abs(x - prop.x) <= prop.hx && Math.abs(z - prop.z) <= prop.hz) height = Math.max(height, prop.h);
  }
  return height;
}

const PLAYER_RADIUS = 0.45;
const boxColliders = [];
const cylColliders = [];
for (const stall of SKY_SHOPS) {
  boxColliders.push({ minX: stall.x - 1.5, maxX: stall.x + 1.5, minZ: stall.z - 1.0, maxZ: stall.z + 1.0, bottom: 65, top: 68.1 });
}
boxColliders.push(
  { minX: -58, maxX: -57.7, minZ: -13, maxZ: 13, bottom: 65, top: 66.4 },
  { minX: -58, maxX: -18, minZ: -13, maxZ: -12.7, bottom: 65, top: 66.4 },
  { minX: -58, maxX: -18, minZ: 12.7, maxZ: 13, bottom: 65, top: 66.4 },
  { minX: -18.3, maxX: -18, minZ: -13, maxZ: -6, bottom: 65, top: 66.4 },
  { minX: -18.3, maxX: -18, minZ: 6, maxZ: 13, bottom: 65, top: 66.4 },
  { minX: -18.5, maxX: -8.5, minZ: -6.3, maxZ: -6, bottom: 65, top: 66.3 },
  { minX: -18.5, maxX: -8.5, minZ: 6, maxZ: 6.3, bottom: 65, top: 66.3 },
);
boxColliders.push({ minX: -1.7, maxX: 1.7, minZ: 10.3, maxZ: 13.7, bottom: 0, top: 0.9 });
for (const benchX of [-4.6, 4.6]) {
  boxColliders.push({ minX: benchX - 0.95, maxX: benchX + 0.95, minZ: 11.55, maxZ: 12.45, bottom: 0, top: 1.0 });
}
for (const [tx, tz] of [[-10, 16], [10, 19], [-14, -2]]) cylColliders.push({ x: tx, z: tz, r: 0.45, bottom: 0, top: 6 });
for (const [lx, lz] of [[-8, 8], [8, 8], [-8, -8], [8, -8]]) cylColliders.push({ x: lx, z: lz, r: 0.3, bottom: 0, top: 3.7 });
for (const [px, pz] of postPositions) cylColliders.push({ x: px, z: pz - 25, r: 0.42, bottom: 0, top: 3.3 });
for (const tx of [-8.6, 8.6]) cylColliders.push({ x: tx, z: -19.8, r: 0.32, bottom: 0, top: 4.7 });
cylColliders.push({ x: -7, z: 5, r: 0.6, bottom: 65, top: 67.2 });

// Ampliación +20x20 del pueblo: calles de asfalto con rayas viales y aceras
// conectando Ring, Parque y casas, límites sólidos y cobertura urbana.
const ASPHALT = 0x3a3d42;
function road(x, z, w, d) {
  part(townGroup, [w, 0.06, d], ASPHALT, [x, 0.03, z]);
}
function sidewalk(x, z, w, d) {
  part(townGroup, [w, 0.1, d], 0xb0b6bd, [x, 0.05, z]);
}
function dashX(x1, x2, z) {
  for (let dx = x1; dx <= x2; dx += 3.4) part(townGroup, [1.7, 0.02, 0.2], 0xf2d24b, [dx, 0.07, z]);
}
function dashZ(z1, z2, x) {
  for (let dz = z1; dz <= z2; dz += 3.4) part(townGroup, [0.2, 0.02, 1.7], 0xf2d24b, [x, 0.07, dz]);
}
road(19.9, -25, 28.2, 6);
road(-19.9, -25, 28.2, 6);
road(0, 24, 68, 6);
road(-34, -0.5, 6, 55);
road(34, -0.5, 6, 55);
road(0, -14.6, 6, 9.6);
dashX(7.4, 33, -25);
dashX(-33, -7.4, -25);
dashX(-32, 32, 24);
dashZ(-26, 25, -34);
dashZ(-26, 25, 34);
dashZ(-18, -11.5, 0);
sidewalk(19.9, -28.7, 28.2, 1.3);
sidewalk(19.9, -21.3, 28.2, 1.3);
sidewalk(-19.9, -28.7, 28.2, 1.3);
sidewalk(-19.9, -21.3, 28.2, 1.3);
sidewalk(0, 20.7, 68, 1.3);
sidewalk(0, 27.3, 68, 1.3);
sidewalk(-36.6, -0.5, 1.3, 55);
sidewalk(-30.3, -0.5, 1.3, 55);
sidewalk(36.6, -0.5, 1.3, 55);
sidewalk(30.3, -0.5, 1.3, 55);
sidewalk(-3.7, -14.6, 1.3, 9.6);
sidewalk(3.7, -14.6, 1.3, 9.6);
for (const [wx, wz, w, d] of [[0, -47.5, 97, 1], [0, 47.5, 97, 1], [-47.5, 0, 1, 97], [47.5, 0, 1, 97]]) {
  part(townGroup, [w, 3, d], 0x8f8b84, [wx, 1.5, wz], { castShadow: true });
  part(townGroup, [w + 0.2, 0.25, d + 0.2], 0x6e3b2e, [wx, 3.12, wz]);
  boxColliders.push({ minX: wx - w / 2, maxX: wx + w / 2, minZ: wz - d / 2, maxZ: wz + d / 2, bottom: 0, top: 3 });
}
function coverWall(x, z, w, d, h, color) {
  part(townGroup, [w, h, d], color, [x, h / 2, z], { castShadow: true });
  part(townGroup, [w + 0.2, 0.14, d + 0.2], 0x6e3b2e, [x, h + 0.07, z]);
  boxColliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, bottom: 0, top: h });
  propTops.push({ x, z, hx: w / 2, hz: d / 2, h });
}
for (const [x, z, w, d, h, color] of [
  [13, -25, 5, 0.7, 2.4, 0x9c5f4a],
  [-13, -25, 5, 0.7, 2.4, 0x9c5f4a],
  [22, -21.5, 6, 0.7, 1.35, 0xa8adb3],
  [-22, -28.5, 6, 0.7, 1.35, 0xa8adb3],
  [12, 21.5, 6, 0.7, 1.35, 0xa8adb3],
  [-12, 26.5, 6, 0.7, 1.35, 0xa8adb3],
  [30.9, -12, 0.7, 5, 2.4, 0x9c5f4a],
  [-30.9, 10, 0.7, 5, 2.4, 0x9c5f4a],
  [16, 8, 4, 0.7, 1.35, 0xa8adb3],
  [-16, 8, 4, 0.7, 1.35, 0xa8adb3],
]) coverWall(x, z, w, d, h, color);
for (const [mx, mz] of [[8, -21.5], [-8, -28.5], [18, 26.5], [-18, 21.5], [31.5, 16], [-31.5, -16], [-2.9, -17]]) {
  coverWall(mx, mz, 2.4, 0.55, 0.95, 0xc9ced4);
}
function parkedCar(x, z, color, alongZ = false) {
  const car = new THREE.Group();
  part(car, [4.2, 0.72, 1.8], color, [0, 0.66, 0], { castShadow: true });
  part(car, [2.2, 0.6, 1.62], 0x9be2f3, [-0.1, 1.28, 0], glassMat);
  part(car, [2.3, 0.5, 1.7], color, [-0.1, 1.66, 0], { castShadow: true });
  for (const [wx2, wz2] of [[1.35, 0.82], [-1.35, 0.82], [1.35, -0.82], [-1.35, -0.82]]) {
    const wheel = cyl(car, 0.33, 0.33, 0.24, 0x1d2126, [wx2, 0.33, wz2], { segments: 10 });
    wheel.rotation.x = Math.PI / 2;
  }
  part(car, [0.1, 0.16, 0.42], 0xfff3c4, [2.12, 0.72, 0.55]);
  part(car, [0.1, 0.16, 0.42], 0xfff3c4, [2.12, 0.72, -0.55]);
  part(car, [0.1, 0.14, 0.42], 0xc23b3b, [-2.12, 0.72, 0.55]);
  part(car, [0.1, 0.14, 0.42], 0xc23b3b, [-2.12, 0.72, -0.55]);
  car.position.set(x, 0, z);
  if (alongZ) car.rotation.y = Math.PI / 2;
  townGroup.add(car);
  const hx = alongZ ? 1.05 : 2.2;
  const hz = alongZ ? 2.2 : 1.05;
  boxColliders.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, bottom: 0, top: 1.4 });
  propTops.push({ x, z, hx, hz, h: 1.4 });
}
parkedCar(24, -26.9, 0xc23b3b);
parkedCar(-24, -23.1, 0x2e6dd8);
parkedCar(28, 25.8, 0xe9b23c);
parkedCar(-28, 22.2, 0x4da35a);
parkedCar(2.2, -12.4, 0x2e6dd8, true);

// Fusión de geometrías estáticas del pueblo por material para reducir draw calls.
function mergeTownGeometries(group) {
  group.updateWorldMatrix(true, true);
  const buckets = new Map();
  const meshes = [];
  group.traverse((node) => {
    if (node.isMesh && !node.userData.weaponId) meshes.push(node);
  });
  for (const mesh of meshes) {
    const geometry = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
    const key = mesh.material.uuid;
    if (!buckets.has(key)) buckets.set(key, { material: mesh.material, geometries: [], casts: false });
    const bucket = buckets.get(key);
    bucket.geometries.push(geometry);
    bucket.casts = bucket.casts || mesh.castShadow;
  }
  for (const mesh of meshes) {
    mesh.removeFromParent();
    mesh.geometry.dispose();
  }
  for (const { material, geometries, casts } of buckets.values()) {
    const merged = geometries.length > 1 ? mergeGeometries(geometries) : geometries[0];
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    group.add(mesh);
    for (const geometry of geometries) if (geometry !== merged) geometry.dispose();
  }
}
mergeTownGeometries(townGroup);

function resolveCollisions(pos) {
  const headY = pos.y + 1.7;
  for (const collider of boxColliders) {
    if (pos.y >= collider.top - 0.55 || headY <= collider.bottom) continue;
    const closestX = Math.max(collider.minX, Math.min(pos.x, collider.maxX));
    const closestZ = Math.max(collider.minZ, Math.min(pos.z, collider.maxZ));
    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq >= PLAYER_RADIUS * PLAYER_RADIUS) continue;
    if (distSq > 1e-6) {
      const dist = Math.sqrt(distSq);
      pos.x = closestX + dx / dist * PLAYER_RADIUS;
      pos.z = closestZ + dz / dist * PLAYER_RADIUS;
    } else {
      const pushLeft = pos.x - collider.minX;
      const pushRight = collider.maxX - pos.x;
      const pushDown = pos.z - collider.minZ;
      const pushUp = collider.maxZ - pos.z;
      const minPush = Math.min(pushLeft, pushRight, pushDown, pushUp);
      if (minPush === pushLeft) pos.x = collider.minX - PLAYER_RADIUS;
      else if (minPush === pushRight) pos.x = collider.maxX + PLAYER_RADIUS;
      else if (minPush === pushDown) pos.z = collider.minZ - PLAYER_RADIUS;
      else pos.z = collider.maxZ + PLAYER_RADIUS;
    }
  }
  for (const collider of cylColliders) {
    if (pos.y >= collider.top - 0.55 || headY <= collider.bottom) continue;
    const dx = pos.x - collider.x;
    const dz = pos.z - collider.z;
    const distSq = dx * dx + dz * dz;
    const minDist = collider.r + PLAYER_RADIUS;
    if (distSq >= minDist * minDist || distSq <= 1e-6) continue;
    const dist = Math.sqrt(distSq);
    pos.x = collider.x + dx / dist * minDist;
    pos.z = collider.z + dz / dist * minDist;
  }
  for (const house of houses) {
    if (pos.y >= house.roofHeight - 0.55) continue;
    const dx = pos.x - house.x;
    const dz = pos.z - house.z;
    const cos = Math.cos(house.angle);
    const sin = Math.sin(house.angle);
    const lx = dx * cos + dz * sin;
    const lz = -dx * sin + dz * cos;
    const hw = house.width / 2;
    const hd = house.depth / 2;
    const closestX = Math.max(-hw, Math.min(lx, hw));
    const closestZ = Math.max(-hd, Math.min(lz, hd));
    const ddx = lx - closestX;
    const ddz = lz - closestZ;
    const distSq = ddx * ddx + ddz * ddz;
    if (distSq >= PLAYER_RADIUS * PLAYER_RADIUS) continue;
    let nlx = lx;
    let nlz = lz;
    if (distSq > 1e-6) {
      const dist = Math.sqrt(distSq);
      nlx = closestX + ddx / dist * PLAYER_RADIUS;
      nlz = closestZ + ddz / dist * PLAYER_RADIUS;
    } else {
      const penX = hw + PLAYER_RADIUS - Math.abs(lx);
      const penZ = hd + PLAYER_RADIUS - Math.abs(lz);
      if (penX < penZ) nlx = (lx < 0 ? -1 : 1) * (hw + PLAYER_RADIUS);
      else nlz = (lz < 0 ? -1 : 1) * (hd + PLAYER_RADIUS);
    }
    pos.x = house.x + nlx * cos - nlz * sin;
    pos.z = house.z + nlx * sin + nlz * cos;
  }
}

function avatarSpec(color, skinColor, extra = {}) {
  return {
    shirt: color ?? 0x3574c5,
    skin: skinColor ?? 0xe4b99a,
    sleeve: extra.sleeve ?? null,
    glove: extra.glove ?? null,
    pants: extra.pants ?? 0x303b50,
    armScale: THREE.MathUtils.clamp(Number(extra.armScale) || 1, 0.8, 1.3),
  };
}

function createAvatar(color = 0x3574c5, skinColor = 0xe4b99a, extra = {}) {
  const spec = avatarSpec(color, skinColor, extra);
  const root = new THREE.Group();
  const shirtMat = new THREE.MeshStandardMaterial({ color: spec.shirt, roughness: 0.78 });
  const skinMat = new THREE.MeshStandardMaterial({ color: spec.skin, roughness: 0.72 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: spec.pants, roughness: 0.82 });

  const body = new THREE.Mesh(new RoundedBoxGeometry(0.64, 1.28, 0.36, 3, 0.09), shirtMat);
  body.position.y = 1.03;
  body.castShadow = true;
  root.add(body);

  const head = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.46, 0.46, 3, 0.1), skinMat);
  head.position.y = 1.8;
  head.castShadow = true;
  root.add(head);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1c2128, roughness: 0.4 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.09, 0.02, 2, 0.01), eyeMat);
    eye.position.set(side * 0.11, 0.04, -0.23);
    head.add(eye);
  }

  const armScale = spec.armScale;
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    const sleeve = new THREE.Mesh(new RoundedBoxGeometry(0.2 * armScale, 1.0, 0.2 * armScale, 3, 0.07), shirtMat);
    sleeve.position.y = -0.5;
    arm.add(sleeve);
    const cuff = new THREE.Mesh(new RoundedBoxGeometry(0.21 * armScale, 0.08, 0.21 * armScale, 3, 0.04), shirtMat.clone());
    cuff.material.color.multiplyScalar(0.62);
    cuff.position.y = -1.02;
    arm.add(cuff);
    const handMat = spec.glove != null ? new THREE.MeshStandardMaterial({ color: spec.glove, roughness: 0.68 }) : skinMat;
    const hand = new THREE.Mesh(new RoundedBoxGeometry(0.18 * armScale, 0.24, 0.18 * armScale, 3, 0.055), handMat);
    hand.position.y = -1.18;
    arm.add(hand);
    const wristband = new THREE.Mesh(new THREE.CylinderGeometry(0.085 * armScale, 0.085 * armScale, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0xf2ede0, roughness: 0.9 }));
    wristband.position.y = -1.04;
    arm.add(wristband);
    arm.position.set(side * 0.43, 1.58, 0);
    root.add(arm);
  }

  const legs = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.72, 0.24, 3, 0.07), pantsMat);
    leg.position.set(side * 0.17, 0.36, 0);
    root.add(leg);
    legs.push(leg);
  }

  const setAppearance = (next) => {
    const s = avatarSpec(next?.shirt ?? spec.shirt, next?.skin ?? spec.skin, {
      sleeve: next?.sleeve ?? spec.sleeve,
      glove: next?.glove ?? spec.glove,
      pants: next?.pants ?? spec.pants,
      armScale: next?.armScale ?? spec.armScale,
    });
    shirtMat.color.set(s.shirt);
    skinMat.color.set(s.skin);
    pantsMat.color.set(s.pants);
    for (const arm of root.children) {
      if (arm.isGroup && arm.children.length >= 3) {
        const cuff = arm.children[1];
        const hand = arm.children[2];
        if (cuff?.material !== shirtMat && cuff?.material?.color) cuff.material.color.set(s.shirt).multiplyScalar(0.62);
        if (hand?.material !== skinMat && hand?.material?.color && s.glove != null) hand.material.color.set(s.glove);
      }
    }
  };

  return { root, head, body, legs, setAppearance, spec };
}

function createHealthBar() {
  const group = new THREE.Group();
  const background = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 0.16),
    new THREE.MeshBasicMaterial({ color: 0x20242c, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }),
  );
  group.add(background);
  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 0.1),
    new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide, depthWrite: false }),
  );
  fill.position.z = 0.012;
  fill.renderOrder = 1;
  group.add(fill);
  return { group, fill };
}

const playerData = (await Boxity.init()) ?? Boxity.getPlayer();
const saved = Boxity.loadData('profile', {});
const GUN_DEFAULTS = {
  pistol: { mag: 12, reserve: 120 },
  revolver: { mag: 6, reserve: 120 },
  duals: { mag: 24, reserve: 120 },
  ak27: { mag: 30, reserve: 120 },
  shotgun: { mag: 6, reserve: 120 },
  sniper: { mag: 5, reserve: 120 },
  mg: { mag: 100, reserve: 120 },
};
const HEAL_IDS = ['bandage', 'medkit'];
const EXPLOSIVE_IDS = ['grenade', 'bomb', 'molotov', 'c4'];
const savedOwnedWeapons = Array.isArray(saved.ownedWeapons) ? saved.ownedWeapons : [];
const profile = {
  gameMode: saved.gameMode === 'teams' ? 'teams' : 'ffa',
  health: Number(saved.health) || 100,
  maxHealth: Number(saved.maxHealth) || 100,
  money: Number(saved.money) || 0,
  kills: Number(saved.kills) || 0,
  rebirths: Number(saved.rebirths) || 0,
  strength: Number(saved.strength) || 0,
  weaponId: WEAPON_BY_ID[saved.weaponId] ? saved.weaponId : 'fists',
  ownedWeapons: Array.isArray(saved.ownedWeapons) ? [...new Set(['fists', 'pistol', 'ak27', ...saved.ownedWeapons])] : ['fists', 'pistol', 'ak27'],
  ownedItems: Array.isArray(saved.ownedItems) ? [...new Set(['rookie-belt', ...saved.ownedItems])] : ['rookie-belt'],
  itemId: saved.itemId || 'rookie-belt',
  supplies: {
    bandage: Math.max(0, Number(saved.supplies?.bandage ?? 0)) || 0,
    energy: Math.max(0, Number(saved.supplies?.energy ?? 0)) || 0,
    medkit: Math.max(0, Number(saved.supplies?.medkit ?? 1)) || 0,
    grenade: Math.max(0, Number(saved.supplies?.grenade ?? 0)) || 0,
    bomb: Math.max(0, Number(saved.supplies?.bomb ?? 1)) || 0,
    molotov: Math.max(0, Number(saved.supplies?.molotov ?? 0)) || 0,
    c4: Math.max(0, Number(saved.supplies?.c4 ?? 0)) || 0,
    vest: Math.max(0, Number(saved.supplies?.vest ?? 0)) || 0,
  },
  shield: Math.max(0, Number(saved.shield ?? 0)) || 0,
  abilities: saved.abilities && typeof saved.abilities === 'object' ? { ...saved.abilities } : {},
  equippedAbility: ABILITY_BY_ID[saved.equippedAbility] ? saved.equippedAbility : null,
  specialty: ['ammo', 'medic', 'shield', 'scout'].includes(saved.specialty) ? saved.specialty : 'scout',
  pistolId: WEAPON_BY_ID[saved.pistolId]?.category === 'pistols' && savedOwnedWeapons.includes(saved.pistolId) ? saved.pistolId : 'pistol',
  rifleId: WEAPON_BY_ID[saved.rifleId]?.category === 'rifles' && savedOwnedWeapons.includes(saved.rifleId) ? saved.rifleId : 'ak27',
  utilityId: HEAL_IDS.includes(saved.utilityId) ? saved.utilityId : 'medkit',
  explosiveId: ITEM_BY_ID[saved.explosiveId]?.slot === 'explosive' ? saved.explosiveId : 'bomb',
  slot: ['melee', 'gun1', 'gun2', 'explosive', 'heal'].includes(saved.slot) ? saved.slot : 'gun1',
  ammo: Object.fromEntries(Object.entries(GUN_DEFAULTS).map(([gunId, defaults]) => [gunId, {
    mag: Math.min(defaults.mag, Math.max(0, Number(saved.ammo?.[gunId]?.mag ?? defaults.mag))) || 0,
    reserve: Math.max(120, Math.max(0, Number(saved.ammo?.[gunId]?.reserve ?? defaults.reserve)) || 0),
  }])),
};
profile.maxHealth = Math.max(100, profile.maxHealth);
profile.health = Math.min(profile.maxHealth, profile.health);

const local = createAvatar(playerData.shirtColor ?? 0x3574c5, playerData.skinColor ?? 0xe4b99a);
scene.add(local.root);
const vision = createVision({ camera, playerRoot: local.root, head: local.head, canvas });

function specFromAppearance(appearance = {}) {
  return {
    shirt: appearance.shirtColor ?? playerData.shirtColor ?? 0x3574c5,
    skin: appearance.skinColor ?? playerData.skinColor ?? 0xe4b99a,
    sleeve: appearance.sleeveColor ?? null,
    glove: appearance.gloveColor ?? null,
    pants: appearance.pantsColor ?? 0x303b50,
    armScale: appearance.armScale ?? 1,
  };
}

function applyBoxityAppearance() {
  const appearance = Boxity.getAppearance?.() ?? {};
  const spec = specFromAppearance(appearance);
  playerData.skinColor = spec.skin;
  playerData.shirtColor = spec.shirt;
  local.setAppearance(spec);
  vision.rig.setPalette(spec);
  if (appearance.outfit) Boxity.dressOutfit(appearance.outfit);
  else Boxity.dressOutfit(playerData.outfit ?? null);
}
applyBoxityAppearance();
let localRoot = local.root;
localRoot.position.set(-38, 65, 0);
let officialModel = null;
try {
  const created = await Boxity.createCharacter(playerData.outfit);
  if (created?.isObject3D) {
    created.updateWorldMatrix(true, true);
    const modelBox = new THREE.Box3().setFromObject(created);
    const modelSize = new THREE.Vector3();
    modelBox.getSize(modelSize);
    if (modelSize.y > 0.01) created.scale.multiplyScalar(1.8 / modelSize.y);
    created.position.set(0, 0, 0);
    created.rotation.set(0, 0, 0);
    created.traverse((child) => {
      if ((child.isMesh || child.isSkinnedMesh) && /head|cara|face/i.test(String(child.name || ''))) child.visible = false;
    });
    created.updateWorldMatrix(true, true);
    const finalBox = new THREE.Box3().setFromObject(created);
    const finalHeight = finalBox.max.y - finalBox.min.y;
    if (!Number.isFinite(finalHeight) || finalHeight < 1.2 || finalHeight > 2.6) {
      throw new Error(`official model height out of range: ${finalHeight}`);
    }
    local.root.add(created);
    for (const child of local.root.children) {
      if (child === camera || child === created) continue;
      child.visible = false;
    }
    officialModel = created;
  }
} catch (err) {
  console.warn('[Boxity] official character fallback to blocky avatar', err);
  officialModel = null;
}
if (!officialModel) {
  for (const child of local.root.children) {
    if (child === camera) continue;
    child.visible = true;
  }
}
vision.yaw = 0;

const parachute = new THREE.Group();
const canopy = new THREE.Mesh(
  new THREE.SphereGeometry(1.7, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0xff5f6d, roughness: 0.85, side: THREE.DoubleSide }),
);
parachute.add(canopy);
const parachuteLines = [];
for (let i = 0; i < 6; i += 1) {
  const angle = i * Math.PI / 3;
  parachuteLines.push(
    new THREE.Vector3(Math.cos(angle) * 1.6, 0.1, Math.sin(angle) * 1.6),
    new THREE.Vector3(0, -2.2, 0),
  );
}
parachute.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(parachuteLines), new THREE.LineBasicMaterial({ color: 0x2b2f34 })));
parachute.position.y = 3.6;
parachute.visible = false;
localRoot.add(parachute);

const abilityRing = new THREE.Mesh(
  new THREE.TorusGeometry(0.95, 0.06, 10, 32),
  new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }),
);
abilityRing.rotation.x = -Math.PI / 2;
abilityRing.position.y = 0.18;
abilityRing.visible = false;
localRoot.add(abilityRing);

const others = [];
let zone = 'sky';
let verticalVelocity = 0;
let grounded = false;
let wasGrounded = false;
let attackAt = 0;
let trainingAt = 0;
let ringHintAt = 0;
let toastTimer = 0;
let aimHeld = false;
let adsActive = false;
let lastPointer = null;
let lastStateSent = 0;
let attackHeld = false;
let fallPeakY = 65;
let parachuteActive = false;
let openShopKind = null;
let nextShotAt = 0;
let reloadDoneAt = 0;
let weaponTab = 'pistols';
let energyUntil = 0;
let roomSize = 1;
let fightOpen = false;
let practiceMode = false;
let deployCountdownActive = false;
let deployCountdownEndsAt = 0;
let deployCountdownBeep = -1;
let roundActive = false;
let roundEndsAt = 0;
let roundKills = new Map();
let podiumOpen = false;
let podiumAutoAt = 0;
let crouching = false;
let slideRequestAt = 0;
let dying = false;
let deathStartAt = 0;
const ROUND_DURATION = 240000;

let safeFall = false;

const ui = {
  room: document.querySelector('#room-count'),
  status: document.querySelector('#room-status'),
  health: document.querySelector('#health'),
  damage: document.querySelector('#damage'),
  money: document.querySelector('#money'),
  kills: document.querySelector('#kills'),
  medkits: document.querySelector('#medkits'),
  bombs: document.querySelector('#bombs'),
  shield: document.querySelector('#shield'),
  ability: document.querySelector('#ability'),
  rebirths: document.querySelector('#rebirths'),
  rebirth: document.querySelector('#rebirth'),
  zone: document.querySelector('#zone'),
  weapon: document.querySelector('#weapon-label'),
  ammo: document.querySelector('#ammo'),
  shopModal: document.querySelector('#shop-modal'),
  shopTitle: document.querySelector('#shop-title'),
  shopTabs: document.querySelector('#shop-tabs'),
  shopItems: document.querySelector('#shop-items'),
  shopClose: document.querySelector('#shop-close'),
  shopCrossLinks: document.querySelector('#shop-cross-links'),
  shopLinkAmmo: document.querySelector('#shop-link-ammo'),
  shopLinkAbilities: document.querySelector('#shop-link-abilities'),
  training: document.querySelector('#training'),
  portal: document.querySelector('#portal'),
  toast: document.querySelector('#toast'),
  dev: document.querySelector('#dev-simulate'),
  hotbarSlots: Array.from(document.querySelectorAll('.hotbar-slot')),
  mute: document.querySelector('#mute'),
  crosshair: document.querySelector('#crosshair'),
  damageIndicator: document.querySelector('#damage-indicator'),
  damageVignette: document.querySelector('#damage-vignette'),
  roundClock: document.querySelector('#round-clock'),
  teamScore: document.querySelector('#team-score'),
  modePanel: document.querySelector('#mode-panel'),
  modeFfa: document.querySelector('#mode-ffa'),
  modeTeams: document.querySelector('#mode-teams'),
  modeSimulate: document.querySelector('#simulate-six'),
  deployCountdown: document.querySelector('#deploy-countdown'),
  podium: document.querySelector('#podium'),
  podiumList: document.querySelector('#podium-list'),
  podiumNext: document.querySelector('#podium-next'),
  minimap: document.querySelector('#minimap'),
  specHint: document.querySelector('#spec-hint'),
};

const SLOT_SHORT = {
  fists: 'Puños', bat: 'Bate', pipe: 'Tubería', chair: 'Silla', extinguisher: 'Extintor', hammer: 'Martillo',
  pistol: 'Pistola', revolver: 'Revólver', duals: 'Duales', ak27: 'AK-27', shotgun: 'Escopeta', sniper: 'Francotirador', mg: 'Ametralladora',
  grenade: 'Granada', bomb: 'Dinamita', molotov: 'Molotov', c4: 'C4', bandage: 'Vendas', medkit: 'Botiquín',
};

for (const slot of ui.hotbarSlots) {
  slot.addEventListener('click', () => selectSlot(slot.dataset.slot));
  slot.addEventListener('touchstart', (event) => {
    event.preventDefault();
    selectSlot(slot.dataset.slot);
  }, { passive: false });
}

if (ui.mute) {
  ui.mute.addEventListener('click', () => {
    ui.mute.textContent = sounds.toggleMuted() ? '\ud83d\udd07' : '\ud83d\udd0a';
  });
}
if (ui.modeFfa) ui.modeFfa.addEventListener('click', () => setGameMode('ffa'));
if (ui.modeTeams) ui.modeTeams.addEventListener('click', () => setGameMode('teams'));
if (ui.modeSimulate) ui.modeSimulate.addEventListener('click', simulateSixPlayers);
if (ui.podiumNext) ui.podiumNext.addEventListener('click', resumeNextRound);
if (ui.modeFfa) ui.modeFfa.classList.toggle('active', profile.gameMode === 'ffa');
if (ui.modeTeams) ui.modeTeams.classList.toggle('active', profile.gameMode === 'teams');

function ammoText(gunId) {
  const ammo = profile.ammo[gunId];
  return ammo ? `${ammo.mag}/${ammo.reserve}` : '';
}

function updateHotbar() {
  const slots = {
    melee: { id: profile.weaponId, count: '' },
    gun1: { id: profile.pistolId, count: ammoText(profile.pistolId) },
    gun2: { id: profile.rifleId, count: ammoText(profile.rifleId) },
    explosive: { id: profile.explosiveId, count: `x${profile.supplies[profile.explosiveId] ?? 0}` },
    heal: { id: profile.utilityId, count: `x${profile.supplies[profile.utilityId] ?? 0}` },
  };
  for (const slot of ui.hotbarSlots) {
    const entry = slots[slot.dataset.slot];
    if (!entry) continue;
    const name = slot.querySelector('.slot-name');
    const count = slot.querySelector('.slot-count');
    if (name) name.textContent = SLOT_SHORT[entry.id] ?? name.textContent;
    if (count) count.textContent = entry.count;
    slot.classList.toggle('active', profile.slot === slot.dataset.slot);
  }
}

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('visible'), 1800);
}

const SPECIALTIES = {
  ammo: { icon: '🎖️', name: 'Munición', cooldown: 26000, hint: '[H] Caja de Munición · recarga a tu equipo (18s)' },
  medic: { icon: '🏥', name: 'Curador', cooldown: 30000, hint: '[H] Botiquín de Área · +12 HP/s (15s)' },
  shield: { icon: '🛡️', name: 'Apoyo', cooldown: 34000, hint: '[H] Escudo Portátil · cobertura sólida (22s)' },
  scout: { icon: '📡', name: 'Explorador', cooldown: 0, hint: 'Pasiva · marca enemigos a la vista (+$25)' },
};
const SPEC_KEYS = { F1: 'ammo', F2: 'medic', F3: 'shield', F4: 'scout' };
const specCards = Array.from(document.querySelectorAll('.spec-card'));
let specCooldownAt = 0;
let scoutCheckAt = 0;
let minimapDrawAt = 0;
const deployables = [];
const specRaycaster = new THREE.Raycaster();

function townAllies() {
  if (profile.gameMode !== 'teams') return [];
  return others.filter((bot) => bot.alive && bot.team === 'red');
}

function selectSpecialty(id) {
  if (!SPECIALTIES[id] || profile.specialty === id) return;
  profile.specialty = id;
  persist();
  sounds.playReloadClick('draw');
  refreshHud();
}

function activateSpecialty() {
  const now = performance.now();
  if (dying || openShopKind || podiumOpen) return;
  if (zone !== 'town' || (!fightOpen && !practiceMode)) {
    showToast('📡 Las especialidades se usan en combate (pueblo).');
    return;
  }
  if (profile.specialty === 'scout') {
    showToast('📡 El Explorador es pasivo: marca enemigos a la vista.');
    return;
  }
  if (now < specCooldownAt) {
    showToast(`⏳ Especialidad lista en ${Math.ceil((specCooldownAt - now) / 1000)}s`);
    return;
  }
  specCooldownAt = now + SPECIALTIES[profile.specialty].cooldown;
  const groundY = floorAt(localRoot.position.x, localRoot.position.z);
  if (profile.specialty === 'ammo') deployAmmoCrate(now, groundY);
  else if (profile.specialty === 'medic') deployMedicAura(now, groundY);
  else deployShieldWall(now);
  sounds.playDeploy();
  refreshHud();
}

function deployAmmoCrate(now, groundY) {
  const group = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.56, 0.62), new THREE.MeshStandardMaterial({ color: 0x3f6b35, roughness: 0.7, metalness: 0.15 }));
  box.position.y = 0.29;
  box.castShadow = true;
  group.add(box);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.09, 0.68), new THREE.MeshStandardMaterial({ color: 0x2c4f27, roughness: 0.6 }));
  lid.position.y = 0.6;
  group.add(lid);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.58, 0.16), new THREE.MeshStandardMaterial({ color: 0xd9b24a, metalness: 0.5, roughness: 0.4 }));
  band.position.y = 0.29;
  group.add(band);
  group.position.set(localRoot.position.x, groundY, localRoot.position.z);
  scene.add(group);
  deployables.push({ kind: 'ammo', group, until: now + 18000, tickAt: now, paid: new Set() });
  showToast('🎖️ Caja de Munición desplegada (18s)');
}

function deployMedicAura(now, groundY) {
  const group = new THREE.Group();
  const aura = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.1, 10, 42), new THREE.MeshStandardMaterial({ color: 0x35d07a, emissive: 0x1c7a47, emissiveIntensity: 0.7, transparent: true, opacity: 0.7 }));
  aura.rotation.x = -Math.PI / 2;
  aura.position.y = 0.12;
  group.add(aura);
  const kit = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.42), new THREE.MeshStandardMaterial({ color: 0xe8eef2, roughness: 0.5 }));
  kit.position.y = 0.18;
  group.add(kit);
  const cross = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.37, 0.44), new THREE.MeshStandardMaterial({ color: 0x2ea45c, roughness: 0.5 }));
  cross.position.y = 0.18;
  group.add(cross);
  group.position.set(localRoot.position.x, groundY, localRoot.position.z);
  scene.add(group);
  deployables.push({ kind: 'medic', group, aura, until: now + 15000, tickAt: now, paid: new Set() });
  showToast('🏥 Botiquín de Área desplegado (15s)');
}

function deployShieldWall(now) {
  const group = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.35, 0.18), new THREE.MeshStandardMaterial({ color: 0x4a5a70, roughness: 0.55, metalness: 0.6 }));
  plate.position.y = 0.68;
  plate.castShadow = true;
  group.add(plate);
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.12, 0.28), new THREE.MeshStandardMaterial({ color: 0x2e3a4a, metalness: 0.7, roughness: 0.35 }));
  frameTop.position.y = 1.32;
  group.add(frameTop);
  const frameBottom = frameTop.clone();
  frameBottom.position.y = 0.06;
  group.add(frameBottom);
  for (const side of [-1.28, 1.28]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.7), new THREE.MeshStandardMaterial({ color: 0x27303d, metalness: 0.6, roughness: 0.5 }));
    foot.position.set(side, 0.06, 0.12);
    group.add(foot);
  }
  const yaw = vision.yaw;
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const pos = localRoot.position.clone().addScaledVector(forward, 1.9);
  const groundY = floorAt(pos.x, pos.z);
  group.position.set(pos.x, groundY, pos.z);
  group.rotation.y = yaw;
  scene.add(group);
  const hx = Math.abs(Math.cos(yaw)) * 1.42 + Math.abs(Math.sin(yaw)) * 0.2;
  const hz = Math.abs(Math.sin(yaw)) * 1.42 + Math.abs(Math.cos(yaw)) * 0.2;
  const collider = { minX: pos.x - hx, maxX: pos.x + hx, minZ: pos.z - hz, maxZ: pos.z + hz, bottom: groundY, top: groundY + 1.35 };
  boxColliders.push(collider);
  deployables.push({ kind: 'shield', group, until: now + 22000, collider });
  showToast('🛡️ Escudo Portátil desplegado (22s)');
}

function updateDeployables(dt, now) {
  for (let index = deployables.length - 1; index >= 0; index -= 1) {
    const entry = deployables[index];
    if (now >= entry.until) {
      if (entry.kind === 'shield') {
        const colliderIndex = boxColliders.indexOf(entry.collider);
        if (colliderIndex >= 0) boxColliders.splice(colliderIndex, 1);
      }
      scene.remove(entry.group);
      deployables.splice(index, 1);
      continue;
    }
    if (entry.kind === 'medic' && entry.aura) entry.aura.rotation.z += dt * 1.2;
    if (now < entry.tickAt) continue;
    entry.tickAt = now + 1000;
    const units = [{ isPlayer: true, pos: localRoot.position }, ...townAllies().map((bot) => ({ isPlayer: false, pos: bot.root.position, bot }))];
    for (const unit of units) {
      const dist = Math.hypot(unit.pos.x - entry.group.position.x, unit.pos.z - entry.group.position.z);
      if (dist > (entry.kind === 'medic' ? 3.4 : 4.4)) continue;
      if (entry.kind === 'ammo') {
        if (unit.isPlayer) {
          if (entry.paid.has('player')) continue;
          entry.paid.add('player');
          for (const gunId of Object.keys(GUN_DEFAULTS)) {
            const ammo = profile.ammo[gunId];
            ammo.mag = Math.max(ammo.mag, GUN_DEFAULTS[gunId].mag);
            ammo.reserve += GUN_DEFAULTS[gunId].mag;
          }
          showToast('🎖️ Cargadores y reserva rellenados');
        } else {
          unit.bot.magLeft = WEAPON_BY_ID[unit.bot.weaponId]?.mag ?? unit.bot.magLeft;
          if (!entry.paid.has(unit.bot.id)) {
            entry.paid.add(unit.bot.id);
            profile.money += 40;
            showToast('🎖️ Aliado abastecido +$40');
            refreshHud();
          }
        }
      } else if (entry.kind === 'medic') {
        if (unit.isPlayer) {
          if (profile.health < profile.maxHealth) profile.health = Math.min(profile.maxHealth, profile.health + 12);
        } else {
          unit.bot.health = Math.min(unit.bot.maxHealth ?? 100, unit.bot.health + 12);
          if (!entry.paid.has(unit.bot.id)) {
            entry.paid.add(unit.bot.id);
            profile.money += 40;
            showToast('🏥 Aliado curado +$40');
            refreshHud();
          }
        }
      }
    }
  }
}

function botSpotMarker(bot) {
  if (bot.markMesh) return bot.markMesh;
  const mesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28),
    new THREE.MeshBasicMaterial({ color: 0xff2f3f, transparent: true, opacity: 0.92, depthTest: false }),
  );
  mesh.renderOrder = 999;
  mesh.position.y = 2.85;
  bot.root.add(mesh);
  bot.markMesh = mesh;
  return mesh;
}

function updateScout(now) {
  if (profile.specialty !== 'scout' || zone !== 'town' || (!fightOpen && !practiceMode) || dying) return;
  if (now < scoutCheckAt) return;
  scoutCheckAt = now + 600;
  const origin = new THREE.Vector3(localRoot.position.x, localRoot.position.y + 1.6, localRoot.position.z);
  const forward = new THREE.Vector3(-Math.sin(vision.yaw), 0, -Math.cos(vision.yaw));
  for (const bot of others) {
    if (!bot.alive || bot.isPlayer) continue;
    if (profile.gameMode === 'teams' && bot.team === 'red') continue;
    if ((bot.markedUntil ?? 0) > now) continue;
    const dx = bot.root.position.x - origin.x;
    const dz = bot.root.position.z - origin.z;
    const flat = Math.hypot(dx, dz);
    if (flat > 65 || flat < 2) continue;
    if (forward.dot(new THREE.Vector3(dx / flat, 0, dz / flat)) < 0.42) continue;
    const dir = new THREE.Vector3(dx, bot.root.position.y + 1.4 - origin.y, dz).normalize();
    specRaycaster.set(origin, dir);
    specRaycaster.far = Math.max(1, flat - 0.6);
    if (specRaycaster.intersectObject(townGroup, true).length) continue;
    bot.markedUntil = now + 6000;
    botSpotMarker(bot).visible = true;
    profile.money += 25;
    sounds.playSpot();
    showToast('📡 Enemigo marcado +$25');
    refreshHud();
  }
}

function updateMarkers(now) {
  for (const bot of others) {
    if (!bot.markMesh) continue;
    const active = bot.alive && (bot.markedUntil ?? 0) > now;
    bot.markMesh.visible = active;
    if (active) {
      bot.markMesh.rotation.y += 0.035;
      bot.markMesh.position.y = 2.85 + Math.sin(now / 220) * 0.07;
    }
  }
}

function updateMinimap(now) {
  const ctx = ui.minimap?.getContext('2d');
  if (!ctx || zone !== 'town') return;
  if (now - minimapDrawAt < 120) return;
  minimapDrawAt = now;
  const size = 150;
  const c = size / 2;
  const k = (c - 8) / 55;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, c - 2, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = 'rgba(13, 21, 38, 0.82)';
  ctx.fillRect(0, 0, size, size);
  const px = localRoot.position.x;
  const pz = localRoot.position.z;
  const yaw = vision.yaw;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const toMap = (wx, wz) => {
    const dx = wx - px;
    const dz = wz - pz;
    return [c + (dx * cosY - dz * sinY) * k, c + (dx * sinY + dz * cosY) * k];
  };
  const [ringX, ringY] = toMap(0, -25);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(ringX - 4, ringY - 4, 8, 8);
  ctx.strokeStyle = '#fbbf2466';
  ctx.strokeRect(ringX - 6, ringY - 6, 12, 12);
  for (const bot of others) {
    if (!bot.alive || bot.isPlayer) continue;
    const [sx, sy] = toMap(bot.root.position.x, bot.root.position.z);
    if (Math.hypot(sx - c, sy - c) > c - 5) continue;
    if (profile.gameMode === 'teams' && bot.team === 'red') {
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    const marked = (bot.markedUntil ?? 0) > now;
    const firing = (bot.lastShotAt ?? 0) > now - 1200;
    if (!marked && !firing) continue;
    ctx.fillStyle = marked ? '#ff2f3f' : '#fb923c';
    ctx.beginPath();
    ctx.arc(sx, sy, marked ? 3.8 : 3, 0, Math.PI * 2);
    ctx.fill();
    if (marked) {
      ctx.strokeStyle = '#ff2f3f88';
      ctx.beginPath();
      ctx.arc(sx, sy, 6.2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#f5f7fa';
  ctx.beginPath();
  ctx.moveTo(c, c - 6);
  ctx.lineTo(c - 4.2, c + 5);
  ctx.lineTo(c + 4.2, c + 5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function clearSpecialtyDeployments() {
  for (const entry of deployables) {
    if (entry.kind === 'shield') {
      const colliderIndex = boxColliders.indexOf(entry.collider);
      if (colliderIndex >= 0) boxColliders.splice(colliderIndex, 1);
    }
    scene.remove(entry.group);
  }
  deployables.length = 0;
  specCooldownAt = 0;
  for (const bot of others) {
    bot.markedUntil = 0;
    if (bot.markMesh) bot.markMesh.visible = false;
  }
}

for (const card of specCards) {
  card.addEventListener('click', () => selectSpecialty(card.dataset.spec));
  card.addEventListener('touchstart', (event) => {
    event.preventDefault();
    selectSpecialty(card.dataset.spec);
  }, { passive: false });
}

function effectiveDamage() {
  const weapon = WEAPON_BY_ID[profile.weaponId];
  const item = ITEMS.find((entry) => entry.id === profile.itemId) ?? ITEMS[0];
  return Math.round((weapon.damage + profile.strength + (item.damage ?? 0)) * (1 + profile.rebirths * 0.2));
}

function currentWeapon() {
  return WEAPON_BY_ID[profile.weaponId] ?? WEAPON_BY_ID.fists;
}

function setGameMode(mode) {
  profile.gameMode = mode;
  persist();
  if (ui.modeFfa) ui.modeFfa.classList.toggle('active', mode === 'ffa');
  if (ui.modeTeams) ui.modeTeams.classList.toggle('active', mode === 'teams');
  if (heliBlue) heliBlue.group.visible = mode === 'teams';
  heliStripeMat.color.setHex(mode === 'teams' ? 0xc23b3b : 0x2e6dd8);
  showToast(mode === 'teams' ? '\ud83d\udd34\ud83d\udd35 Modo Equipos: rojo vs azul, sin fuego amigo.' : '\u2694\ufe0f Modo Todos contra Todos seleccionado.');
}

function startRound() {
  roundActive = true;
  podiumOpen = false;
  clearSpecialtyDeployments();
  if (ui.podium) ui.podium.hidden = true;
  roundEndsAt = performance.now() + ROUND_DURATION;
  roundKills = new Map([['player', 0]]);
  others.forEach((bot, index) => {
    bot.team = profile.gameMode === 'teams' ? (index % 2 === 0 ? 'blue' : 'red') : null;
    if (heliBlue) heliBlue.group.visible = profile.gameMode === 'teams';
    heliStripeMat.color.setHex(profile.gameMode === 'teams' ? 0xc23b3b : 0x2e6dd8);
    bot.displayColor = profile.gameMode === 'teams'
      ? (bot.team === 'red' ? 0xc23b3b : 0x2e6dd8)
      : (bot.baseColor ?? 0xb94f51);
    if (bot.body) bot.body.material.color.setHex(bot.displayColor);
    roundKills.set(bot.id, 0);
  });
  if (ui.teamScore) ui.teamScore.hidden = profile.gameMode !== 'teams';
  showToast(profile.gameMode === 'teams'
    ? '\ud83d\udd34\ud83d\udd35 \u00a1Ronda de Equipos: 4:00 minutos!'
    : '\u2694\ufe0f \u00a1Ronda Todos contra Todos: 4:00 minutos!');
  Boxity.reportStats({ kills: profile.kills, money: profile.money });
}

function updateTeamScore() {
  let red = 0;
  let blue = 0;
  for (const [id, kills] of roundKills) {
    if (id === 'player') red += kills;
    else {
      const bot = others.find((entry) => entry.id === id);
      if (bot?.team === 'red') red += kills;
      else blue += kills;
    }
  }
  if (ui.teamScore) ui.teamScore.textContent = `\ud83d\udd34 ${red} vs ${blue} \ud83d\udd35`;
}

function endRound(now) {
  roundActive = false;
  const standings = [{ id: 'player', name: '\u00a1T\u00fa!', team: 'red', kills: roundKills.get('player') ?? 0 }];
  for (const bot of others) {
    standings.push({
      id: bot.id,
      name: bot.team === 'red' ? 'Luchador Rojo' : bot.team === 'blue' ? 'Luchador Azul' : 'Rival',
      team: bot.team ?? null,
      kills: roundKills.get(bot.id) ?? 0,
    });
  }
  standings.sort((a, b) => b.kills - a.kills);
  const prizes = [1000, 500, 250];
  const medals = ['\ud83e\udd47 1\u00b0', '\ud83e\udd48 2\u00b0', '\ud83e\udd49 3\u00b0'];
  if (ui.podiumList) {
    ui.podiumList.replaceChildren();
    for (let place = 0; place < 3; place += 1) {
      const entry = standings[place];
      if (!entry) break;
      const row = document.createElement('div');
      row.className = 'podium-row';
      const prize = entry.id === 'player' ? ` \u00b7 +$${prizes[place]}` : '';
      row.textContent = `${medals[place]} ${entry.name} \u00b7 \u2694\ufe0f ${entry.kills} kills${prize}`;
      ui.podiumList.append(row);
      if (entry.id === 'player') profile.money += prizes[place];
    }
    if (profile.gameMode === 'teams') {
      const redTotal = standings.filter((entry) => entry.team === 'red').reduce((sum, entry) => sum + entry.kills, 0);
      const blueTotal = standings.filter((entry) => entry.team === 'blue').reduce((sum, entry) => sum + entry.kills, 0);
      const winner = redTotal >= blueTotal ? 'red' : 'blue';
      const row = document.createElement('div');
      row.className = 'podium-row team';
      row.textContent = winner === 'red'
        ? `\ud83d\udd34 Equipo Rojo gana ${redTotal} vs ${blueTotal} \u00b7 +$400`
        : `\ud83d\udd35 Equipo Azul gana ${blueTotal} vs ${redTotal}`;
      ui.podiumList.append(row);
      if (winner === 'red') profile.money += 400;
    }
  }
  persist();
  refreshHud();
  sounds.playBell();
  podiumOpen = true;
  podiumAutoAt = now + 9000;
  if (ui.podium) ui.podium.hidden = false;
  Boxity.reportStats({ kills: profile.kills, money: profile.money, wins: profile.rebirths });
}

function resumeNextRound() {
  podiumOpen = false;
  if (ui.podium) ui.podium.hidden = true;
  startRound();
}

function updateRound(now) {
  if (!fightOpen && !practiceMode) {
    roundActive = false;
    if (ui.roundClock) ui.roundClock.hidden = true;
    if (ui.teamScore) ui.teamScore.hidden = true;
    return;
  }
  if (podiumOpen) {
    if (now >= podiumAutoAt) resumeNextRound();
    return;
  }
  if (!roundActive) {
    startRound();
    return;
  }
  const remaining = Math.max(0, roundEndsAt - now);
  if (ui.roundClock) {
    ui.roundClock.hidden = false;
    const total = Math.ceil(remaining / 1000);
    const minutes = Math.floor(total / 60);
    const seconds = String(total % 60).padStart(2, '0');
    ui.roundClock.textContent = `\u23f1 ${minutes}:${seconds}`;
  }
  if (profile.gameMode === 'teams') updateTeamScore();
  if (remaining <= 0) endRound(now);
}

function creditNearestBot() {
  let best = null;
  let bestDistance = 14;
  for (const bot of others) {
    if (!bot.alive) continue;
    const distance = Math.hypot(bot.root.position.x - localRoot.position.x, bot.root.position.z - localRoot.position.z);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = bot;
    }
  }
  if (best) roundKills.set(best.id, (roundKills.get(best.id) ?? 0) + 1);
}

function handleCrouchInput() {
  if (dying) return;
  const sprinting = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const moving = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].some((code) => keys.has(code))
    || ['forward', 'back', 'left', 'right'].some((key) => touchKeys.has(key));
  if (sprinting && moving) {
    slideRequestAt = performance.now();
    return;
  }
  crouching = !crouching;
  showToast(crouching ? '\ud83e\ude7a Agachado: m\u00e1s sigiloso y preciso.' : '\ud83e\ude9a De pie.');
}

function persist() {
  Boxity.saveData('profile', profile);
}

function openShop(kind) {
  openShopKind = kind;
  ui.shopTitle.textContent = kind === 'guns' ? '🏪 Armería' : kind === 'abilities' ? '⚡ Tienda de Habilidades' : kind === 'ammo' ? '🏪 Tienda de Munición' : '🎒 Equipamientos';
  if (ui.shopCrossLinks) ui.shopCrossLinks.hidden = kind !== 'supplies';
  renderShopList();
  ui.shopModal.hidden = false;
  if (document.pointerLockElement) document.exitPointerLock();
}

function closeShop() {
  openShopKind = null;
  ui.shopModal.hidden = true;
}

function buyAmmo(gunId, amount, price) {
  if (profile.money < price) {
    showToast('No tienes suficiente dinero.');
    return;
  }
  profile.money -= price;
  profile.ammo[gunId].reserve += amount;
  sounds.playPurchase();
  persist();
  refreshHud();
  renderShopList();
  showToast(`Munición +${amount} (reserva: ${profile.ammo[gunId].reserve}).`);
}

function buyWeapon(entry, owned, killsLocked) {
  if (killsLocked) {
    showToast(`🔒 Necesitas ${entry.requiredKills.toLocaleString('es-ES')} kills para la ${entry.name}.`);
    return;
  }
  if (!owned) {
    if (profile.money < entry.price) {
      showToast('No tienes suficiente dinero.');
      return;
    }
    profile.money -= entry.price;
    profile.ownedWeapons.push(entry.id);
    const defaults = GUN_DEFAULTS[entry.id];
    if (defaults) profile.ammo[entry.id] = { mag: defaults.mag, reserve: defaults.reserve };
    sounds.playPurchase();
  }
  if (entry.type === 'gun') {
    if (entry.category === 'pistols') {
      profile.pistolId = entry.id;
      profile.slot = 'gun1';
    } else {
      profile.rifleId = entry.id;
      profile.slot = 'gun2';
    }
  } else {
    profile.weaponId = entry.id;
    profile.slot = 'melee';
  }
  persist();
  updateHeldMesh();
  refreshHud();
  renderShopList();
  showToast(`${entry.name} equipado.`);
}

function buyAbility(ability) {
  if (ability.price && profile.money < ability.price) {
    showToast('No tienes suficiente dinero.');
    return;
  }
  if (ability.price) profile.money -= ability.price;
  profile.abilities[ability.id] = 1;
  sounds.playPurchase();
  profile.equippedAbility = ability.id;
  abilityState.readyAt = 0;
  persist();
  refreshHud();
  renderShopList();
  showToast(`${ability.name} comprada y equipada en [F] (3.0s).`);
}

function equipAbility(ability) {
  profile.equippedAbility = ability.id;
  persist();
  refreshHud();
  renderShopList();
  showToast(`${ability.name} equipada en [F].`);
}

function upgradeAbility(ability, level, cost) {
  if (profile.money < cost) {
    showToast('No tienes suficiente dinero.');
    return;
  }
  profile.money -= cost;
  profile.abilities[ability.id] = level + 1;
  sounds.playPurchase();
  persist();
  refreshHud();
  renderShopList();
  showToast(`${ability.name} mejorada a Nv${level + 1} (${(abilityDuration(level + 1) / 1000).toFixed(1)}s).`);
}

function renderShopList() {
  ui.shopItems.replaceChildren();
  if (!openShopKind) return;
  const addRow = (labelText, buttonLabel, onClick, rowStyle) => {
    const row = document.createElement('div');
    row.className = 'catalog-item';
    if (rowStyle) Object.assign(row.style, rowStyle);
    const label = document.createElement('span');
    label.textContent = labelText;
    const button = document.createElement('button');
    button.textContent = buttonLabel;
    button.addEventListener('click', onClick);
    row.append(label, button);
    ui.shopItems.append(row);
    return row;
  };
  if (openShopKind === 'guns') {
    ui.shopTabs.replaceChildren();
    for (const tab of WEAPON_TABS) {
      const tabButton = document.createElement('button');
      tabButton.textContent = tab.label;
      tabButton.className = 'shop-tab';
      if (weaponTab === tab.id) tabButton.classList.add('active');
      tabButton.addEventListener('click', () => {
        weaponTab = tab.id;
        renderShopList();
      });
      ui.shopTabs.append(tabButton);
    }
    for (const entry of WEAPONS.filter((weapon) => weapon.category === weaponTab)) {
      const owned = profile.ownedWeapons.includes(entry.id);
      const equipped = entry.category === 'pistols'
        ? profile.pistolId === entry.id
        : entry.category === 'rifles' ? profile.rifleId === entry.id : profile.weaponId === entry.id;
      const killsLocked = Boolean(entry.requiredKills) && profile.kills < entry.requiredKills;
      const priceLabel = entry.requiredKills
        ? `⚔️ ${entry.requiredKills.toLocaleString('es-ES')} Kills + $${entry.price.toLocaleString('es-ES')}`
        : entry.price ? `$${entry.price.toLocaleString('es-ES')}` : 'Gratis';
      addRow(`${entry.name} · ${priceLabel}${killsLocked ? ' · 🔒' : ''}`, equipped ? 'Equipado' : owned ? 'Equipar' : 'Comprar', () => buyWeapon(entry, owned, killsLocked));
    }
    if (weaponTab === 'melee') {
      for (const entry of ITEMS.filter((item) => item.type === 'belt')) {
        const owned = profile.ownedItems.includes(entry.id);
        const selected = profile.itemId === entry.id;
        addRow(`${entry.name} · ${entry.price ? `$${entry.price.toLocaleString('es-ES')}` : 'Gratis'}`, selected ? 'Equipado' : owned ? 'Equipar' : 'Comprar', () => {
          if (!owned) {
            if (profile.money < entry.price) {
              showToast('No tienes suficiente dinero.');
              return;
            }
            profile.money -= entry.price;
            profile.ownedItems.push(entry.id);
          }
          profile.itemId = entry.id;
          persist();
          refreshHud();
          renderShopList();
          showToast(`${entry.name} equipado.`);
        });
      }
    } else if (weaponTab === 'pistols') {
      addRow('🔩 Munición de Pistola (+36) · $60', 'Comprar', () => buyAmmo('pistol', 36, 60));
      addRow('🔩 Munición de Revólver (+24) · $100', 'Comprar', () => buyAmmo('revolver', 24, 100));
      addRow('🔩 Munición de Pistolas Duales (+72) · $130', 'Comprar', () => buyAmmo('duals', 72, 130));
    } else {
      addRow('🔩 Munición de AK-27 (+90) · $120', 'Comprar', () => buyAmmo('ak27', 90, 120));
      addRow('🔩 Munición de Escopeta (+24) · $150', 'Comprar', () => buyAmmo('shotgun', 24, 150));
      addRow('🔩 Munición de Francotirador (+20) · $200', 'Comprar', () => buyAmmo('sniper', 20, 200));
      addRow('🔩 Munición de Ametralladora (+200) · $300', 'Comprar', () => buyAmmo('mg', 200, 300));
    }
  } else if (openShopKind === 'abilities') {
    for (const ability of ABILITIES) {
      const level = profile.abilities[ability.id] ?? 0;
      const rarity = RARITY_BY_ID[ability.rarity];
      const equipped = profile.equippedAbility === ability.id;
      const priceLabel = ability.price ? `$${ability.price.toLocaleString('es-ES')}` : 'Gratis';
      const row = addRow(
        level
          ? `${ability.name} · ${rarity.name} · Nv${level} · ${(abilityDuration(level) / 1000).toFixed(1)}s`
          : `${ability.name} · ${rarity.name} · ${priceLabel} · ${ability.cooldown / 1000}s CD`,
        level === 0 ? 'Comprar' : equipped ? 'Equipada [F]' : 'Equipar',
        () => (level === 0 ? buyAbility(ability) : equipAbility(ability)),
        { borderColor: rarity.color },
      );
      const actions = document.createElement('span');
      actions.className = 'ability-actions';
      if (level >= 1) {
        if (level < MAX_LEVEL) {
          const cost = upgradeCost(ability, level);
          const upgradeButton = document.createElement('button');
          upgradeButton.textContent = `⬆️ Mejorar (+1s) · $${cost.toLocaleString('es-ES')}`;
          upgradeButton.addEventListener('click', () => upgradeAbility(ability, level, cost));
          actions.append(upgradeButton);
        } else {
          const maxLabel = document.createElement('span');
          maxLabel.textContent = '⬆️ MÁX 7s';
          maxLabel.className = 'ability-max';
          actions.append(maxLabel);
        }
      }
      row.append(actions);
    }
  } else if (openShopKind === 'ammo') {
    addRow('🔩 Caja de Balas de Pistola (+48) · $80', 'Comprar', () => buyAmmo('pistol', 48, 80));
    addRow('🔩 Munición de Revólver (+24) · $100', 'Comprar', () => buyAmmo('revolver', 24, 100));
    addRow('🔩 Munición de Pistolas Duales (+72) · $130', 'Comprar', () => buyAmmo('duals', 72, 130));
    addRow('🔩 Munición de AK-27 (+90) · $120', 'Comprar', () => buyAmmo('ak27', 90, 120));
    addRow('🔩 Cartuchos de Escopeta (+24) · $150', 'Comprar', () => buyAmmo('shotgun', 24, 150));
    addRow('🔩 Balas de Francotirador (+20) · $200', 'Comprar', () => buyAmmo('sniper', 20, 200));
    addRow('🔩 Munición de Ametralladora (+200) · $300', 'Comprar', () => buyAmmo('mg', 200, 300));
  } else {
    for (const entry of ITEMS.filter((item) => item.type === 'tactic')) {
      const instant = entry.id === 'energy' || entry.id === 'vest';
      const stock = instant ? '' : ` · x${profile.supplies[entry.id] ?? 0}`;
      addRow(`${entry.name}${stock} · $${entry.price}`, instant ? 'Comprar y usar' : 'Comprar +1', () => {
        if (profile.money < entry.price) {
          showToast('No tienes suficiente dinero.');
          return;
        }
        profile.money -= entry.price;
        if (instant) {
          if (entry.id === 'vest') {
            profile.shield = Math.min(100, profile.shield + entry.shield);
            showToast(`${entry.name}: escudo ${profile.shield}.`);
          } else {
            energyUntil = performance.now() + entry.speedBoost * 1000;
            showToast(`⚡ Energía: +35% de velocidad por ${entry.speedBoost}s.`);
          }
        } else {
          profile.supplies[entry.id] = (profile.supplies[entry.id] ?? 0) + 1;
          sounds.playPurchase();
          showToast(`${entry.name} comprado (llevas ${profile.supplies[entry.id]}).`);
        }
        persist();
        refreshHud();
        renderShopList();
      });
    }
  }
}

function currentGun() {
  if (profile.slot === 'gun1') return WEAPON_BY_ID[profile.pistolId] ?? null;
  if (profile.slot === 'gun2') return WEAPON_BY_ID[profile.rifleId] ?? null;
  return null;
}

function selectSlot(slotId) {
  if (!SLOTS.includes(slotId)) return;
  if (profile.slot === slotId) {
    if (slotId === 'heal') {
      const next = HEAL_IDS[(HEAL_IDS.indexOf(profile.utilityId) + 1) % HEAL_IDS.length];
      profile.utilityId = next;
      persist();
      updateHeldMesh();
      vision.rig.play('equip', performance.now());
      refreshHud();
      showToast(`Curación: ${ITEM_BY_ID[next].name}`);
    }
    if (slotId === 'explosive') {
      if (placedC4Entry) {
        detonateC4(performance.now());
        return;
      }
      const owned = EXPLOSIVE_IDS.filter((id) => (profile.supplies[id] ?? 0) > 0);
      if (!owned.length) {
        showToast('No tienes explosivos: cómpralos en la tienda.');
        return;
      }
      const currentIndex = owned.indexOf(profile.explosiveId);
      const next = owned[(currentIndex + 1) % owned.length] ?? owned[0];
      profile.explosiveId = next;
      persist();
      updateHeldMesh();
      vision.rig.play('equip', performance.now());
      refreshHud();
      showToast(`Explosivo: ${ITEM_BY_ID[next].name}`);
    }
    return;
  }
  profile.slot = slotId;
  persist();
  updateHeldMesh();
  vision.rig.play('equip', performance.now());
  refreshHud();
}

function updateHeldMesh() {
  const gun = currentGun();
  if (gun) {
    const gunPreset = gun.id === 'duals' ? 'duals'
      : gun.category === 'pistols' ? 'gun1h' : 'gun2h';
    vision.rig.setWeapon(gun.createMesh(), gunPreset);
  } else if (profile.slot === 'melee') {
    const weaponId = profile.weaponId;
    const preset = weaponId === 'bat' || weaponId === 'hammer' ? 'melee2h'
      : weaponId === 'chair' ? 'chair' : 'melee';
    vision.rig.setWeapon(weaponId === 'fists' ? null : WEAPON_BY_ID[weaponId].createMesh(), preset);
  } else if (profile.slot === 'explosive') {
    const mesh = ITEM_BY_ID[profile.explosiveId].createMesh();
    mesh.userData.itemId = profile.explosiveId;
    vision.rig.setWeapon(mesh, 'item');
  } else if (profile.slot === 'heal') {
    const mesh = ITEM_BY_ID[profile.utilityId].createMesh();
    mesh.userData.itemId = profile.utilityId;
    vision.rig.setWeapon(mesh, 'item');
  } else {
    vision.rig.setWeapon(null, 'melee');
  }
}

function refreshHud() {
  const roomLabel = `${roomSize}/16`;
  ui.room.textContent = roomLabel;
  ui.status.textContent = deployCountdownActive
    ? '⏳ Iniciando partida...'
    : fightOpen
      ? '🔥 ¡Combate abierto en el pueblo!'
      : `⏳ Esperando jugadores: ${roomSize}/6 mínimo (👥 Simular 6 Jugadores)`;
  ui.health.textContent = `${Math.ceil(profile.health)} / ${profile.maxHealth}`;
  ui.damage.textContent = effectiveDamage();
  ui.money.textContent = `$${profile.money}`;
  ui.kills.textContent = profile.kills;
  ui.medkits.textContent = profile.supplies[profile.utilityId] ?? 0;
  ui.bombs.textContent = profile.supplies[profile.explosiveId] ?? 0;
  ui.shield.textContent = profile.shield ?? 0;
  ui.rebirths.textContent = profile.rebirths;
  ui.zone.textContent = zone === 'sky' ? '🚁 Helicóptero de Despliegue' : 'Pueblo-Ciudad · y = 0';
  const gun = currentGun();
  const gunAmmo = gun ? profile.ammo[gun.id] : null;
  ui.ammo.textContent = gunAmmo ? `${gunAmmo.mag} / ${gunAmmo.reserve}` : '—';
  let weaponText;
  if (gun) weaponText = `${gun.name} · ${gunAmmo.mag}/${gunAmmo.reserve}`;
  else if (profile.slot === 'melee') weaponText = `${WEAPON_BY_ID[profile.weaponId].name} · ${ITEMS.find((item) => item.id === profile.itemId)?.name ?? ''}`;
  else if (profile.slot === 'heal') weaponText = `${ITEM_BY_ID[profile.utilityId].name} · click para usar`;
  else if (profile.slot === 'explosive') weaponText = `${ITEM_BY_ID[profile.explosiveId].name} · click para usar`;
  else weaponText = 'Puños · guardia de lucha';
  ui.weapon.textContent = weaponText;
  ui.training.hidden = zone !== 'sky';
  document.body.classList.toggle('in-combat', zone === 'town');
  for (const card of specCards) card.classList.toggle('active', card.dataset.spec === profile.specialty);
  if (ui.specHint) ui.specHint.textContent = zone === 'sky' ? `${SPECIALTIES[profile.specialty].icon} ${SPECIALTIES[profile.specialty].hint}` : '';
  if (ui.modePanel) ui.modePanel.hidden = zone !== 'sky' || fightOpen || deployCountdownActive;
  ui.portal.hidden = true;
  ui.rebirth.disabled = profile.money < 1500;
  updateHotbar();
  refreshAbilityHud();
}

const BOT_LOADOUT = ['bat', 'chair', 'pistol', 'ak27'];

function addBot(index, position, practice = false) {
  const baseColor = [0xb94f51, 0x8c58bd, 0x31968e][index % 3];
  const avatar = createAvatar(baseColor);
  avatar.root.position.set(position.x, position.y, position.z);
  const bar = createHealthBar();
  bar.group.position.y = 2.35;
  avatar.root.add(bar.group);
  const weaponDef = WEAPON_BY_ID[BOT_LOADOUT[index % BOT_LOADOUT.length]];
  const weaponMesh = weaponDef.createMesh();
  weaponMesh.scale.setScalar(2.4);
  weaponMesh.position.set(0.42, 1.12, -0.22);
  weaponMesh.rotation.set(0.2, Math.PI, 0.12);
  avatar.root.add(weaponMesh);
  scene.add(avatar.root);
  const now = performance.now();
  others.push({
    id: practice ? `practice-bot-${index}` : `dev-bot-${index}`,
    root: avatar.root,
    head: avatar.head,
    body: avatar.body,
    legs: avatar.legs,
    weaponMesh,
    baseColor,
    displayColor: baseColor,
    health: 100,
    maxHealth: 100,
    damage: Math.round(weaponDef.damage * (weaponDef.pellets ?? 1) * (practice ? 0.22 : 0.32)),
    yaw: 0,
    nextAttack: 0,
    nextShot: 0,
    weaponId: weaponDef.id,
    ranged: weaponDef.type === 'gun',
    respawnAt: 0,
    alive: true,
    isBot: true,
    practice,
    bar,
    phase: Math.random() * 10,
    strafePhase: Math.random() * Math.PI * 2,
    healsLeft: 1,
    lastHitAt: 0,
    swapUntil: 0,
    reloadUntil: 0,
    burstLeft: 0,
    state: null,
    stateUntil: 0,
    coverSpot: null,
    coverUntil: 0,
    grenadeAt: now + 7000 + Math.random() * 6000,
    band: -1,
    magLeft: weaponDef.mag,
    visK: 1,
    detourUntil: 0,
    detourX: 0,
    detourZ: 0,
  });
}

const BOT_BAND_WEAPONS = [
  ['bat', 'chair', 'pipe'],
  ['shotgun', 'bat', 'extinguisher'],
  ['ak27', 'pistol', 'revolver', 'duals'],
  ['sniper', 'mg', 'ak27'],
];

function botPickWeapon(bot, band) {
  const options = BOT_BAND_WEAPONS[band] ?? BOT_BAND_WEAPONS[2];
  return options[Math.floor(bot.phase * 13 + band) % options.length];
}

function botEquipWeapon(bot, weaponId, now) {
  const def = WEAPON_BY_ID[weaponId];
  if (!def || bot.weaponId === def.id) return;
  bot.weaponId = def.id;
  bot.ranged = def.type === 'gun';
  bot.damage = Math.round(def.damage * (def.pellets ?? 1) * (bot.practice ? 0.22 : 0.32));
  bot.magLeft = def.mag;
  bot.burstLeft = 0;
  if (bot.weaponMesh) bot.root.remove(bot.weaponMesh);
  const mesh = def.createMesh();
  mesh.scale.setScalar(2.4);
  mesh.position.set(0.42, 1.12, -0.22);
  mesh.rotation.set(0.2, Math.PI, 0.12);
  bot.root.add(mesh);
  bot.weaponMesh = mesh;
  bot.state = 'swap';
  bot.stateUntil = now + 650;
  bot.swapUntil = bot.stateUntil;
}

function startFight() {
  if (fightOpen) return;
  fightOpen = true;
  sounds.playBell();
  for (let index = others.length - 1; index >= 0; index -= 1) {
    if (others[index].practice) continue;
    scene.remove(others[index].root);
    others.splice(index, 1);
  }
  if (roomSize >= 3 && Boxity.isCreator()) {
    addBot(0, { x: 4, y: 0, z: -6 });
    addBot(1, { x: -5, y: 0, z: -8 });
  }
  showToast('¡Combate abierto! Usa el portal para saltar al pueblo.');
  refreshHud();
}

const SIM_NAMES = ['Luchador Sim 1', 'Luchador Sim 2', 'Luchador Sim 3', 'Luchador Sim 4', 'Luchador Sim 5'];
const SIM_TOWN_SPOTS = [
  { x: 4, z: -6 }, { x: -5, z: -8 }, { x: 6, z: 4 }, { x: -6, z: 6 }, { x: 0, z: -14 },
];
const SIM_COLORS = [0xc23b3b, 0x2e6dd8, 0x74c894, 0xc18ae0, 0xf4ca62];

function startDeployCountdown() {
  deployCountdownActive = true;
  deployCountdownEndsAt = performance.now() + 10000;
  deployCountdownBeep = -1;
  if (ui.deployCountdown) ui.deployCountdown.hidden = false;
  if (ui.modePanel) ui.modePanel.hidden = true;
  refreshHud();
}

function updateDeployCountdown(now) {
  if (!deployCountdownActive) return;
  const remaining = Math.max(0, deployCountdownEndsAt - now);
  const total = Math.ceil(remaining / 1000);
  if (ui.deployCountdown) {
    ui.deployCountdown.textContent = `⏳ Iniciando partida en 0:${String(total).padStart(2, '0')}...`;
  }
  if (total <= 3 && total !== deployCountdownBeep) {
    deployCountdownBeep = total;
    sounds.playBeep(total === 0);
  }
  if (remaining <= 0) deployToHelicopters();
}

function deployToHelicopters() {
  deployCountdownActive = false;
  if (ui.deployCountdown) ui.deployCountdown.hidden = true;
  fightOpen = true;
  startRound();
  verticalVelocity = 0;
  grounded = true;
  fallPeakY = 65;
  localRoot.position.set(0, 65, 2);
  vision.yaw = 0;
  let blueSlot = 0;
  let redSlot = 0;
  for (const bot of others) {
    if (bot.practice) continue;
    if (bot.team === 'blue') {
      bot.root.position.set(27 + Math.cos(blueSlot * 2.1) * 1.7, 65, -6 + Math.sin(blueSlot * 2.1) * 1.7);
      blueSlot += 1;
    } else {
      bot.root.position.set(Math.cos(redSlot * 2.1) * 1.7, 65, 2 + Math.sin(redSlot * 2.1) * 1.7);
      redSlot += 1;
    }
  }
  sounds.playBell();
  showToast(profile.gameMode === 'teams'
    ? '🚁 Estás en el Helicóptero Rojo: camina a la compuerta y pulsa [E] para saltar.'
    : '🚁 Estás en el Helicóptero de Despliegue: camina a la compuerta y pulsa [E] para saltar.');
  refreshHud();
}

function simulateSixPlayers() {
  if (fightOpen || deployCountdownActive || dying) return;
  roomSize = 6;
  if (ui.modeSimulate) ui.modeSimulate.disabled = true;
  for (let index = 0; index < SIM_TOWN_SPOTS.length; index += 1) {
    addBot(index, { x: SIM_TOWN_SPOTS[index].x, y: 0, z: SIM_TOWN_SPOTS[index].z });
  }
  for (let index = 0; index < SIM_TOWN_SPOTS.length; index += 1) {
    spawnRemoteAvatar({ id: `sim-${index}`, name: SIM_NAMES[index], skinColor: 0xe7b899, shirtColor: SIM_COLORS[index] }, index + 1);
  }
  sounds.playBell();
  showToast('👥 Sala llena: 6/6 jugadores. ¡Preparados!');
  startDeployCountdown();
}

function changeZone(nextZone) {
  zone = nextZone;
  parachuteActive = false;
  parachute.visible = false;
  if (nextZone === 'town') {
    startRound();
    sounds.stopRotor();
    localRoot.position.set(0, 0, 10);
    verticalVelocity = 0;
    grounded = true;
    fallPeakY = 0;
    showToast(fightOpen ? '¡El Todos contra Todos ha comenzado!' : 'Modo práctica: 4 bots te esperan en el pueblo.');
  } else {
    localRoot.position.set(-38, 65, 0);
    vision.yaw = 0;
    verticalVelocity = 0;
    grounded = true;
    fallPeakY = 65;
    profile.health = profile.maxHealth;
    sounds.startRotor();
    showToast('De vuelta en el Lobby del Cielo.');
  }
  refreshHud();
}

function launchToTown() {
  zone = 'town';
  startRound();
  parachuteActive = false;
  parachute.visible = false;
  let botSpot = 0;
  for (const bot of others) {
    if (bot.practice) continue;
    const spot = SIM_TOWN_SPOTS[botSpot % SIM_TOWN_SPOTS.length];
    bot.root.position.set(spot.x, 0, spot.z);
    botSpot += 1;
  }
  localRoot.position.set(0, 40, 0);
  verticalVelocity = -2;
  grounded = false;
  fallPeakY = 40;
  safeFall = false;
  refreshHud();
  showToast('🪂 ¡Salto al vacío sobre el pueblo! Mantén E para abrir el paracaídas.');
}

function nearestOpponent(maxDistance = Infinity) {
  let best = null;
  let bestDistance = maxDistance;
  for (const opponent of others) {
    if (!opponent.alive) continue;
    if (profile.gameMode === 'teams' && opponent.team === 'red') continue;
    const distance = Math.hypot(opponent.root.position.x - localRoot.position.x, opponent.root.position.z - localRoot.position.z);
    const direction = new THREE.Vector3(
      opponent.root.position.x - localRoot.position.x,
      0,
      opponent.root.position.z - localRoot.position.z,
    ).normalize();
    const forward = new THREE.Vector3(-Math.sin(vision.yaw), 0, -Math.cos(vision.yaw));
    if (distance < bestDistance && (forward.dot(direction) > 0.1 || distance < 1.25)) {
      best = opponent;
      bestDistance = distance;
    }
  }
  return best ? { opponent: best, distance: bestDistance } : null;
}

function meleeAttack() {
  const now = performance.now();
  const weapon = currentWeapon();
  const belt = ITEMS.find((item) => item.id === profile.itemId) ?? ITEMS[0];
  if (now < attackAt) return;
  attackAt = now + Math.max(230, weapon.cooldown + (belt.cooldown ?? 0));
  vision.rig.play('attack', now);
  sounds.playMelee(false);
  const target = nearestOpponent(weapon.reach + belt.reach);
  if (!target || zone !== 'town') return;
  sounds.playMelee(true);
  spawnSparks(target.opponent.root.position.clone().setY(target.opponent.root.position.y + 1.1), 0xc23b3b, 8, 2.4);
  let damage = effectiveDamage();
  if (abilityActive('fury')) damage = Math.round(damage * 1.5);
  if (abilityActive('godmode')) damage *= 2;
  if (damageBot(target.opponent, damage, now)) {
    showToast('¡Victoria! +$100');
    refreshHud();
  } else {
    if (abilityActive('vampire')) healPlayer(Math.round(damage * 0.5));
    showToast(`Golpe: ${damage} de daño`);
  }
}

function attack() {
  const gun = currentGun();
  if (gun) {
    shoot(gun);
    return;
  }
  if (profile.slot === 'explosive') {
    useExplosive(profile.explosiveId);
    return;
  }
  if (profile.slot === 'heal') {
    useUtility(profile.utilityId);
    return;
  }
  meleeAttack();
}

function spawnTracer(from, to) {
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([from, to]),
    new THREE.LineBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.9 }),
  );
  scene.add(line);
  tracers.push({ line, expires: performance.now() + 90 });
}

const casingMaterial = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.9, roughness: 0.3 });

function spawnCasing(origin, aimDirection) {
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.055, 8), casingMaterial);
  casing.position.copy(origin);
  casing.rotation.z = Math.PI / 2;
  scene.add(casing);
  const right = new THREE.Vector3().crossVectors(aimDirection, new THREE.Vector3(0, 1, 0)).normalize();
  visualEffects.push({
    mesh: casing,
    expires: performance.now() + 1400,
    growScale: 1,
    sharedMaterial: true,
    velocity: right.multiplyScalar(1.8 + Math.random() * 1.2)
      .addScaledVector(aimDirection, 0.5)
      .add(new THREE.Vector3(0, 1.7, 0)),
    spin: new THREE.Vector3(Math.random() * 14, Math.random() * 14, Math.random() * 14),
  });
}

function shoot(gun) {
  const now = performance.now();
  if (now < nextShotAt || reloading) return;
  const ammo = profile.ammo[gun.id];
  if (ammo.mag <= 0) {
    nextShotAt = now + 320;
    return;
  }
  nextShotAt = now + gun.fireRate;
  ammo.mag -= 1;
  if (ammo.mag <= 0 && ammo.reserve > 0) reload();
  vision.rig.play('shoot', now);
  sounds.playShot(gun.id);
  const raycaster = new THREE.Raycaster();
  raycaster.far = gun.range;
  const origin = camera.getWorldPosition(new THREE.Vector3());
  const baseDirection = camera.getWorldDirection(new THREE.Vector3());
  const flashMesh = vision.rig.weapon?.userData.flash;
  const start = flashMesh ? flashMesh.getWorldPosition(new THREE.Vector3()) : origin;
  if (flashMesh) {
    flashMesh.visible = true;
    activeFlashes.push({ mesh: flashMesh, until: now + 60 });
  }
  const ejectNode = vision.rig.weapon?.userData.eject;
  spawnCasing(
    ejectNode ? ejectNode.getWorldPosition(new THREE.Vector3()) : start.clone(),
    baseDirection,
  );
  const pellets = gun.pellets ?? 1;
  const damageByTarget = new Map();
  for (let pellet = 0; pellet < pellets; pellet += 1) {
    const direction = baseDirection.clone();
    const spread = gun.spread * (adsActive ? 0.45 : 1);
    if (spread && pellet > 0) {
      direction.x += (Math.random() - 0.5) * spread * 2;
      direction.y += (Math.random() - 0.5) * spread * 2;
      direction.z += (Math.random() - 0.5) * spread * 2;
      direction.normalize();
    }
    const ray = new THREE.Ray(origin, direction);
    let target = null;
    let hitDistance = gun.range;
    for (const opponent of others) {
      if (!opponent.alive) continue;
      if (profile.gameMode === 'teams' && opponent.team === 'red') continue;
      const center = opponent.root.position.clone();
      center.y += 1.1;
      if (ray.distanceToPoint(center) > 0.62) continue;
      const along = center.sub(origin).dot(direction);
      if (along > 0 && along < hitDistance) {
        target = opponent;
        hitDistance = along;
      }
    }
    const tracerEnd = origin.clone().addScaledVector(direction, hitDistance);
    if (!target && zone === 'town') {
      raycaster.set(origin, direction);
      const wallHit = raycaster.intersectObject(townGroup, true).find((hit) => !hit.object.userData.weaponId);
      if (wallHit && wallHit.distance < hitDistance) {
        hitDistance = wallHit.distance;
        tracerEnd.copy(wallHit.point);
        spawnSparks(wallHit.point, 0xffd24b, 6, 3.2);
      }
    }
    spawnTracer(start, tracerEnd);
    if (!target) continue;
    let damage = gun.damage * (1 + profile.rebirths * 0.2);
    if (gun.id === 'shotgun') damage *= hitDistance <= 8 ? 1 : Math.max(0.35, 1 - (hitDistance - 8) * 0.0325);
    if (gun.id === 'sniper') damage *= hitDistance >= 50 ? 1.4 : hitDistance <= 15 ? 0.7 : 1;
    damage = Math.round(damage);
    if (abilityActive('fury')) damage = Math.round(damage * 1.5);
    if (abilityActive('godmode')) damage *= 2;
    damageByTarget.set(target, (damageByTarget.get(target) ?? 0) + damage);
  }
  for (const [target, damage] of damageByTarget) {
    const killed = damageBot(target, damage, now);
    spawnSparks(target.root.position.clone().setY(target.root.position.y + 1.1), 0xc23b3b, 8, 2.6);
    sounds.playHitConfirm();
    if (abilityActive('vampire')) healPlayer(Math.round(damage * 0.5));
    if (killed) {
      showToast('¡Baja! +$100');
    } else if (pellets === 1) {
      showToast(`Impacto: ${damage} de daño`);
    }
    if (abilityActive('explosive')) {
      const boom = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 14, 10),
        new THREE.MeshBasicMaterial({ color: 0xffa53d, transparent: true, opacity: 0.8 }),
      );
      boom.position.copy(target.root.position);
      boom.position.y += 1.1;
      addEffect(boom, 380, 2.6);
      for (const opponent of others) {
        if (!opponent.alive || opponent === target) continue;
        if (Math.hypot(opponent.root.position.x - target.root.position.x, opponent.root.position.z - target.root.position.z) <= 3) {
          damageBot(opponent, 25, now);
        }
      }
    }
  }
  refreshHud();
}

function reload() {
  const gun = currentGun();
  if (!gun || reloading) return;
  const ammo = profile.ammo[gun.id];
  if (ammo.mag >= gun.mag || ammo.reserve <= 0) return;
  reloading = true;
  reloadDoneAt = performance.now() + 1400;
  vision.rig.play('reload', performance.now());
  sounds.playReload();
}

function respawn() {
  profile.health = profile.maxHealth;
  persist();
  changeZone('sky');
}

function healPlayer(amount) {
  profile.health = Math.min(profile.maxHealth, profile.health + amount);
}

function takeDamage(amount, sourcePos = null) {
  if (dying) return;
  sounds.playHurt();
  flashVignette();
  showDamageDirection(sourcePos);
  if (abilityActive('godmode')) {
    refreshHud();
    return;
  }
  if (abilityActive('guard')) amount *= 0.2;
  if (profile.shield > 0) {
    const absorbed = Math.min(profile.shield, amount);
    profile.shield -= absorbed;
    amount -= absorbed;
  }
  profile.health = Math.max(0, profile.health - amount);
  if (profile.health <= 0) {
    Boxity.reportDeath({ zone, kills: profile.kills });
    creditNearestBot();
    dying = true;
    deathStartAt = performance.now();
    sounds.playHeartbeat();
    deathOverlay.classList.add('active');
    if (vision.rig.rig) vision.rig.rig.visible = false;
    showToast('\ud83d\udc80 \u00a1Noqueado! Soltando el arma...');
  }
  refreshHud();
}

function defeatOpponent(opponent, now, creditPlayer = true) {
  opponent.alive = false;
  opponent.root.visible = false;
  opponent.respawnAt = now + 5000;
  if (creditPlayer) {
    roundKills.set('player', (roundKills.get('player') ?? 0) + 1);
    vision.rig.play('celebrate', now);
    profile.kills += 1;
    profile.money += 100;
    Boxity.submitScore(profile.kills);
    Boxity.reportStats({ kills: profile.kills, money: profile.money });
    persist();
  }
}

function damageBot(target, amount, now, killer = null) {
  if (!target || !target.alive) return false;
  target.health -= amount;
  target.lastHitAt = now;
  if (target.health > 0) return false;
  if (killer) roundKills.set(killer.id, (roundKills.get(killer.id) ?? 0) + 1);
  defeatOpponent(target, now, !killer);
  return true;
}

function useUtility(itemId) {
  const item = ITEM_BY_ID[itemId];
  if (!item) return;
  if ((profile.supplies[itemId] ?? 0) <= 0) {
    showToast(`No tienes ${item.name}. Cómpralo en la tienda de ítems.`);
    return;
  }
  if (item.heal && profile.health >= profile.maxHealth) {
    showToast('Ya tienes la salud completa.');
    return;
  }
  profile.supplies[itemId] -= 1;
  persist();
  vision.rig.play('heal');
  if (item.shield) {
    profile.shield = Math.min(100, profile.shield + item.shield);
    showToast(`${item.name}: escudo ${profile.shield}.`);
  } else if (item.speedBoost) {
    energyUntil = performance.now() + item.speedBoost * 1000;
    showToast(`⚡ Energía: +35% de velocidad por ${item.speedBoost}s.`);
  } else if (item.heal) {
    healPlayer(Math.round(profile.maxHealth * item.heal));
    showToast(`${item.name} usado: ${Math.ceil(profile.health)} / ${profile.maxHealth} HP.`);
  }
  refreshHud();
}

function abilityActive(id, now = performance.now()) {
  return abilityState.activeId === id && now < abilityState.endsAt;
}

function addEffect(mesh, life, growScale = 1) {
  scene.add(mesh);
  visualEffects.push({ mesh, expires: performance.now() + life, growScale });
}

const particleMats = new Map();
function particleMaterial(color, opacity = 1) {
  const key = `${color}|${opacity}`;
  if (!particleMats.has(key)) {
    particleMats.set(key, new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity }));
  }
  return particleMats.get(key);
}

function spawnSparks(position, color, count, speed) {
  for (let i = 0; i < count; i += 1) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), particleMaterial(color));
    mesh.position.copy(position);
    const angle = Math.random() * Math.PI * 2;
    visualEffects.push({
      mesh,
      expires: performance.now() + 380 + Math.random() * 280,
      velocity: new THREE.Vector3(Math.cos(angle) * speed * Math.random(), 1.6 + Math.random() * 2.6, Math.sin(angle) * speed * Math.random()),
      spin: new THREE.Vector3(Math.random() * 9, Math.random() * 9, Math.random() * 9),
      sharedMaterial: true,
    });
    scene.add(mesh);
  }
}

function spawnExplosion(x, y, z) {
  sounds.playExplosion();
  const shock = new THREE.Mesh(
    new THREE.RingGeometry(0.6, 1, 28),
    new THREE.MeshBasicMaterial({ color: 0xffe2a8, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false }),
  );
  shock.rotation.x = -Math.PI / 2;
  shock.position.set(x, y + 0.15, z);
  visualEffects.push({ mesh: shock, expires: performance.now() + 480, growScale: 7, fade: 1.8 });
  scene.add(shock);
  for (let i = 0; i < 7; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.32 + Math.random() * 0.3, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0x51565c, transparent: true, opacity: 0.55 }),
    );
    mesh.position.set(x + Math.cos(angle) * 0.7, y + 0.6 + Math.random() * 0.8, z + Math.sin(angle) * 0.7);
    visualEffects.push({
      mesh,
      expires: performance.now() + 900 + Math.random() * 500,
      growScale: 2.2,
      velocity: new THREE.Vector3(Math.cos(angle) * 1.6, 1.4 + Math.random() * 1.2, Math.sin(angle) * 1.6),
      gravity: 0.6,
      fade: 0.7,
    });
    scene.add(mesh);
  }
  spawnSparks(new THREE.Vector3(x, y + 1, z), 0xffa53d, 14, 5);
}

function flashVignette() {
  if (!ui.damageVignette) return;
  ui.damageVignette.classList.add('active');
  clearTimeout(ui.damageVignette._hideTimer);
  ui.damageVignette._hideTimer = setTimeout(() => ui.damageVignette.classList.remove('active'), 320);
}

function showDamageDirection(sourcePos) {
  if (!ui.damageIndicator || !sourcePos) return;
  const dx = sourcePos.x - localRoot.position.x;
  const dz = sourcePos.z - localRoot.position.z;
  const forwardX = -Math.sin(vision.yaw);
  const forwardZ = -Math.cos(vision.yaw);
  const dot = forwardX * dx + forwardZ * dz;
  const cross = forwardX * dz - forwardZ * dx;
  ui.damageIndicator.style.transform = `rotate(${Math.atan2(cross, dot)}rad)`;
  ui.damageIndicator.classList.add('visible');
  clearTimeout(ui.damageIndicator._hideTimer);
  ui.damageIndicator._hideTimer = setTimeout(() => ui.damageIndicator.classList.remove('visible'), 650);
}

function forwardVector() {
  return new THREE.Vector3(-Math.sin(vision.yaw), 0, -Math.cos(vision.yaw));
}

function damageOpponent(opponent, damage, now) {
  opponent.health -= damage;
  if (opponent.health <= 0) {
    defeatOpponent(opponent, now);
    showToast('¡Baja! +$100');
  }
}

function activateAbility() {
  const now = performance.now();
  const ability = profile.equippedAbility ? ABILITY_BY_ID[profile.equippedAbility] : null;
  if (!ability) {
    showToast('No tienes habilidad equipada: cómprala en ⚡ Tienda de Habilidades.');
    return;
  }
  if (abilityState.activeId) {
    showToast('Tu habilidad ya está activa.');
    return;
  }
  if (now < abilityState.readyAt) {
    showToast(`⏳ Habilidad lista en ${Math.ceil((abilityState.readyAt - now) / 1000)}s.`);
    return;
  }
  if (!profile.abilities[ability.id]) {
    showToast('Primero compra la habilidad en la tienda.');
    return;
  }
  abilityState.activeId = ability.id;
  abilityState.data = {};
  abilityState.endsAt = now + abilityDuration(profile.abilities[ability.id]);
  abilityState.readyAt = abilityState.endsAt + ability.cooldown;
  abilityRing.material.color.set(RARITY_BY_ID[ability.rarity].color);
  abilityRing.visible = true;
  applyAbilityStart(ability, now);
  persist();
  refreshHud();
}

function applyAbilityStart(ability, now) {
  const endsAt = abilityState.endsAt;
  switch (ability.id) {
    case 'dash': {
      const move = forwardVector().multiplyScalar(7);
      localRoot.position.add(move);
      localRoot.position.x = THREE.MathUtils.clamp(localRoot.position.x, -90, 90);
      localRoot.position.z = THREE.MathUtils.clamp(localRoot.position.z, -90, 90);
      showToast('💨 ¡Embestida!');
      for (const opponent of others) {
        if (!opponent.alive) continue;
        if (Math.hypot(opponent.root.position.x - localRoot.position.x, opponent.root.position.z - localRoot.position.z) <= 2.4) {
          damageOpponent(opponent, 25, now);
        }
      }
      break;
    }
    case 'quake': {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.14, 10, 32),
        new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 0.9 }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(localRoot.position.x, 0.25, localRoot.position.z);
      addEffect(ring, 600, 8);
      for (const opponent of others) {
        if (!opponent.alive) continue;
        const dx = opponent.root.position.x - localRoot.position.x;
        const dz = opponent.root.position.z - localRoot.position.z;
        const distance = Math.hypot(dx, dz);
        if (distance <= 8) {
          damageOpponent(opponent, 30, now);
          opponent.root.position.x += dx / (distance || 1) * 4;
          opponent.root.position.z += dz / (distance || 1) * 4;
        }
      }
      showToast('⚡ ¡Onda Sísmica!');
      break;
    }
    case 'smoke': {
      const cloud = new THREE.Mesh(
        new THREE.SphereGeometry(3.2, 14, 10),
        new THREE.MeshBasicMaterial({ color: 0x9aa1a8, transparent: true, opacity: 0.55 }),
      );
      cloud.position.set(localRoot.position.x, 1.4, localRoot.position.z);
      addEffect(cloud, abilityDuration(profile.abilities[ability.id]) + 400);
      abilityState.data.smokePos = { x: cloud.position.x, z: cloud.position.z };
      showToast('💨 Bomba de Humo: los bots se confunden.');
      break;
    }
    case 'grapple': {
      const direction = camera.getWorldDirection(new THREE.Vector3());
      const target = localRoot.position.clone().addScaledVector(direction, 24);
      target.x = THREE.MathUtils.clamp(target.x, -90, 90);
      target.z = THREE.MathUtils.clamp(target.z, -90, 90);
      target.y = zone === 'town' ? Math.max(floorAt(target.x, target.z), target.y - 6) : 65;
      spawnTracer(camera.getWorldPosition(new THREE.Vector3()), localRoot.position.clone().setY(localRoot.position.y + 1.4));
      localRoot.position.copy(target);
      safeFall = true;
      showToast('🧲 ¡Gancho de Cuerda!');
      break;
    }
    case 'paralyze': {
      const nearest = others
        .filter((opponent) => opponent.alive
          && Math.hypot(opponent.root.position.x - localRoot.position.x, opponent.root.position.z - localRoot.position.z) <= 15)
        .sort((a, b) => Math.hypot(a.root.position.x - localRoot.position.x, a.root.position.z - localRoot.position.z)
          - Math.hypot(b.root.position.x - localRoot.position.x, b.root.position.z - localRoot.position.z))[0];
      if (nearest) {
        nearest.stunnedUntil = endsAt;
        damageOpponent(nearest, 25, now);
        spawnTracer(localRoot.position.clone().setY(localRoot.position.y + 1.5), nearest.root.position.clone().setY(nearest.root.position.y + 1.2));
      }
      showToast('⚡ Relámpago Paralizante.');
      break;
    }
    case 'decoy': {
      const decoy = createAvatar(0x7ec8ff);
      decoy.root.position.copy(localRoot.position);
      decoy.root.position.y = floorAt(localRoot.position.x, localRoot.position.z);
      scene.add(decoy.root);
      abilityState.data.decoy = decoy.root;
      showToast('🪞 Clon Señuelo activo.');
      break;
    }
    case 'rocket': {
      verticalVelocity = 16;
      grounded = false;
      safeFall = true;
      fallPeakY = Math.max(fallPeakY, localRoot.position.y);
      showToast('🚀 ¡Salto Cohete!');
      break;
    }
    case 'vortex': {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2, 0.12, 10, 32),
        new THREE.MeshBasicMaterial({ color: 0x9b6bff, transparent: true, opacity: 0.9 }),
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(localRoot.position.x, 0.35, localRoot.position.z);
      addEffect(ring, 700, 3);
      for (const opponent of others) {
        if (!opponent.alive) continue;
        const dx = localRoot.position.x - opponent.root.position.x;
        const dz = localRoot.position.z - opponent.root.position.z;
        const distance = Math.hypot(dx, dz);
        if (distance <= 15) {
          opponent.root.position.x += dx / (distance || 1) * Math.max(0, distance - 3);
          opponent.root.position.z += dz / (distance || 1) * Math.max(0, distance - 3);
        }
      }
      showToast('🧲 ¡Vórtice de Atracción!');
      break;
    }
    case 'guard':
      showToast('🛡️ Guardia Inquebrantable: daño recibido -80%.');
      break;
    case 'frost':
      showToast('❄️ Aura Congelante: los cercanos van lento.');
      break;
    case 'vampire':
      showToast('🩸 Vampiro del Ring: te curas al golpear.');
      break;
    case 'fury':
      showToast('🔥 Furia de Campeón: +50% de daño.');
      break;
    case 'ghost':
      showToast('👻 Paso Fantasma: los bots no te ven.');
      break;
    case 'explosive':
      showToast('🔫 Munición Explosiva: impactos con daño en área.');
      break;
    case 'godmode':
      showToast('👑 Modo Dios del Ring: invencible + doble daño.');
      break;
    default:
      break;
  }
}

function updateAbility(now) {
  if (!abilityState.activeId || now < abilityState.endsAt) return;
  if (abilityState.data.decoy) scene.remove(abilityState.data.decoy);
  abilityState.activeId = null;
  abilityState.data = {};
  abilityRing.visible = false;
  refreshHud();
}

function refreshAbilityHud(now = performance.now()) {
  if (!ui.ability) return;
  const ability = profile.equippedAbility ? ABILITY_BY_ID[profile.equippedAbility] : null;
  if (!ability || !(profile.abilities[ability.id] > 0)) {
    ui.ability.textContent = '⚡ [F] —';
    ui.ability.style.color = '';
    return;
  }
  const rarity = RARITY_BY_ID[ability.rarity];
  if (abilityActive(ability.id, now)) {
    ui.ability.textContent = `${ability.name} · ${((abilityState.endsAt - now) / 1000).toFixed(1)}s`;
    ui.ability.style.color = rarity.color;
  } else if (now < abilityState.readyAt) {
    ui.ability.textContent = `⏳ ${Math.ceil((abilityState.readyAt - now) / 1000)}s`;
    ui.ability.style.color = '#94a3b8';
  } else {
    ui.ability.textContent = '⚡ [F] ✅';
    ui.ability.style.color = rarity.color;
  }
}

let placedC4Entry = null;
const fireZones = [];
const botGrenades = [];

function useExplosive(itemId) {
  const item = ITEM_BY_ID[itemId];
  if (!item) return;
  if (itemId === 'c4' && placedC4Entry) {
    vision.rig.play('detonate');
    detonateC4(performance.now());
    return;
  }
  if ((profile.supplies[itemId] ?? 0) <= 0) {
    showToast(`No tienes ${item.name}. C\u00f3mpralo en la tienda de \u00edtems.`);
    return;
  }
  profile.supplies[itemId] -= 1;
  persist();
  refreshHud();
  if (itemId === 'bomb') throwPlanted(item);
  else throwArc(item);
}

function throwArc(config) {
  vision.rig.play('throw');
  const yaw = vision.yaw;
  const startX = localRoot.position.x - Math.sin(yaw) * 0.9;
  const startZ = localRoot.position.z - Math.cos(yaw) * 0.9;
  const ground = zone === 'town' ? floorAt(startX, startZ) : 65;
  const mesh = config.createMesh();
  mesh.position.set(startX, localRoot.position.y + 1.45, startZ);
  scene.add(mesh);
  bombs.push({
    mesh,
    itemId: config.id,
    velocity: new THREE.Vector3(-Math.sin(yaw) * 6.5, 4.4, -Math.cos(yaw) * 6.5),
    ground,
    fuseEnd: config.fuse ? performance.now() + config.fuse * 1000 : 0,
    zoneMesh: null,
    flash: null,
  });
  if (config.id === 'grenade') showToast('\ud83e\udde8 Granada lanzada: explota en 2.5s, \u00a1al\u00e9jate!');
  else if (config.id === 'molotov') showToast('\ud83d\udd25 Molotov lanzado: fuego en el \u00e1rea, \u00a1no pises las llamas!');
  else showToast('\ud83d\udce1 C4 lanzada: detona con Q o [4].');
}

function throwPlanted(config) {
  vision.rig.play('throw');
  const yaw = vision.yaw;
  const startX = localRoot.position.x - Math.sin(yaw) * 1.1;
  const startZ = localRoot.position.z - Math.cos(yaw) * 1.1;
  const ground = zone === 'town' ? floorAt(startX, startZ) : 65;
  const mesh = config.createMesh();
  mesh.position.set(startX, localRoot.position.y + 1.45, startZ);
  scene.add(mesh);
  const dangerZone = new THREE.Mesh(
    new THREE.CircleGeometry(config.blastRadius, 36),
    new THREE.MeshBasicMaterial({ color: 0xff2d2d, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }),
  );
  dangerZone.rotation.x = -Math.PI / 2;
  dangerZone.position.set(startX, ground + 0.04, startZ);
  scene.add(dangerZone);
  bombs.push({
    mesh,
    itemId: config.id,
    velocity: new THREE.Vector3(-Math.sin(yaw) * 5, 3.4, -Math.cos(yaw) * 5),
    ground,
    fuseEnd: performance.now() + config.fuse * 1000,
    zoneMesh: dangerZone,
    flash: null,
  });
  showToast('\ud83d\udca3 Dinamita encendida: \u00a1al\u00e9jate, el da\u00f1o alcanza a todos!');
}

function detonateC4(now) {
  if (!placedC4Entry) return;
  const entry = placedC4Entry;
  placedC4Entry = null;
  detonate(entry, now);
}

function createFireZone(x, z, ground, config, now) {
  const group = new THREE.Group();
  group.position.set(x, ground + 0.05, z);
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(config.burnRadius, 30),
    new THREE.MeshBasicMaterial({ color: 0xff7b2d, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }),
  );
  disc.rotation.x = -Math.PI / 2;
  group.add(disc);
  for (let flame = 0; flame < 7; flame += 1) {
    const flameMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.22 + Math.random() * 0.14, 0.8 + Math.random() * 0.7, 8),
      new THREE.MeshBasicMaterial({ color: flame % 2 ? 0xffa53d : 0xff5722, transparent: true, opacity: 0.75 }),
    );
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * config.burnRadius * 0.8;
    flameMesh.position.set(Math.cos(angle) * radius, 0.4, Math.sin(angle) * radius);
    group.add(flameMesh);
  }
  scene.add(group);
  fireZones.push({ mesh: group, until: now + config.burnTime * 1000, nextTick: 0, config });
}

function updateFireZones(dt, now) {
  for (let index = fireZones.length - 1; index >= 0; index -= 1) {
    const fireZone = fireZones[index];
    if (now >= fireZone.until) {
      scene.remove(fireZone.mesh);
      fireZone.mesh.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose();
      });
      fireZones.splice(index, 1);
      continue;
    }
    fireZone.mesh.children[0].material.opacity = 0.26 + 0.16 * Math.abs(Math.sin(now / 130));
    for (let flame = 1; flame < fireZone.mesh.children.length; flame += 1) {
      fireZone.mesh.children[flame].scale.y = 0.8 + 0.35 * Math.sin(now / 90 + flame * 1.7);
    }
    if (now < fireZone.nextTick) continue;
    fireZone.nextTick = now + 500;
    const center = fireZone.mesh.position;
    if (zone === 'town'
      && Math.hypot(localRoot.position.x - center.x, localRoot.position.z - center.z) <= fireZone.config.burnRadius
      && Math.abs(localRoot.position.y - center.y) < 2.2) {
      takeDamage(fireZone.config.burnDamage, center);
    }
    for (const opponent of others) {
      if (!opponent.alive) continue;
      if (profile.gameMode === 'teams' && opponent.team === 'red') continue;
      if (Math.hypot(opponent.root.position.x - center.x, opponent.root.position.z - center.z) <= fireZone.config.burnRadius) {
        damageBot(opponent, fireZone.config.burnDamage, now);
      }
    }
  }
}

function detonate(bomb, now) {
  const config = ITEM_BY_ID[bomb.itemId] ?? ITEM_BY_ID.bomb;
  const center = (bomb.zoneMesh ?? bomb.mesh).position;
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xffb14d, transparent: true, opacity: 0.85 }),
  );
  flash.position.set(center.x, center.y + 0.9, center.z);
  scene.add(flash);
  bomb.flash = flash;
  spawnExplosion(center.x, center.y, center.z);
  bomb.mesh.visible = false;
  if (bomb.zoneMesh) bomb.zoneMesh.visible = false;
  for (const opponent of others) {
    if (!opponent.alive) continue;
    if (profile.gameMode === 'teams' && opponent.team === 'red') continue;
    const distance = Math.hypot(opponent.root.position.x - center.x, opponent.root.position.z - center.z);
    if (distance > config.blastRadius) continue;
    damageBot(opponent, config.blastDamage, now);
  }
  const playerDistance = Math.hypot(localRoot.position.x - center.x, localRoot.position.z - center.z);
  if (playerDistance <= config.blastRadius) takeDamage(config.blastDamage, center);
  persist();
  refreshHud();
  showToast(bomb.itemId === 'c4' ? '\ud83d\udce1 \u00a1La C4 estall\u00f3!' : '\ud83d\udca5 \u00a1La explosi\u00f3n estall\u00f3!');
}

function updateBombs(dt, now) {
  for (let index = bombs.length - 1; index >= 0; index -= 1) {
    const bomb = bombs[index];
    if (bomb.flash) {
      bomb.flash.scale.addScalar(dt * 13);
      bomb.flash.material.opacity -= dt * 1.9;
      if (bomb.flash.material.opacity <= 0) {
        scene.remove(bomb.flash, bomb.mesh);
        if (bomb.zoneMesh) scene.remove(bomb.zoneMesh);
        bombs.splice(index, 1);
      }
      continue;
    }
    if (bomb.itemId === 'c4' && bomb.stuck) {
      bomb.mesh.rotation.y += dt * 2;
      continue;
    }
    bomb.velocity.y -= 18 * dt;
    bomb.mesh.position.addScaledVector(bomb.velocity, dt);
    if (bomb.mesh.position.y <= bomb.ground + 0.14) {
      bomb.mesh.position.y = bomb.ground + 0.14;
      bomb.velocity.set(0, 0, 0);
      if (bomb.itemId === 'molotov') {
        createFireZone(bomb.mesh.position.x, bomb.mesh.position.z, bomb.ground, ITEM_BY_ID.molotov, now);
        scene.remove(bomb.mesh);
        bombs.splice(index, 1);
        showToast('\ud83d\udd25 \u00a1El molotov prendi\u00f3 el suelo!');
        continue;
      }
      if (bomb.itemId === 'c4') {
        bomb.stuck = true;
        placedC4Entry = bomb;
        showToast('\ud83d\udce1 C4 adherida: pulsa Q o [4] para detonarla.');
        continue;
      }
    } else if (bomb.zoneMesh) {
      bomb.zoneMesh.position.x = bomb.mesh.position.x;
      bomb.zoneMesh.position.z = bomb.mesh.position.z;
    }
    bomb.mesh.rotation.y += dt * 5;
    if (bomb.zoneMesh) {
      const pulse = 0.5 + 0.5 * Math.sin(now / 110);
      bomb.zoneMesh.material.opacity = 0.16 + pulse * 0.3;
      bomb.zoneMesh.scale.setScalar(0.9 + pulse * 0.1);
    }
    if (bomb.fuseEnd && now >= bomb.fuseEnd) detonate(bomb, now);
  }
}

function interact() {
  const now = performance.now();
  if (zone === 'sky') {
    for (const stall of SKY_SHOPS) {
      if (Math.hypot(localRoot.position.x - stall.x, localRoot.position.z - stall.z) < 2.9) {
        if (openShopKind === stall.shop) closeShop();
        else openShop(stall.shop);
        return;
      }
    }
  }
  if (zone === 'sky' && Math.hypot(localRoot.position.x + 32, localRoot.position.z - 6) < 2.2 && now - trainingAt > 1800) {
    trainingAt = now;
    profile.strength += 1;
    profile.maxHealth += 5;
    profile.health = Math.min(profile.maxHealth, profile.health + 15);
    persist();
    refreshHud();
    showToast(`Entrenamiento: Fuerza ${profile.strength} · Salud máxima ${profile.maxHealth}`);
    return;
  }
  if (zone === 'sky' && Math.hypot(localRoot.position.x - 8.4, localRoot.position.z) < 3.0) {
    if (fightOpen || practiceMode) launchToTown();
    else showToast('⏳ La compuerta abre al iniciar la partida (pulsa 👥 Simular 6 Jugadores).');
    return;
  }
  if (zone === 'town') {
    const weapon = nearestTownWeapon();
    if (weapon) {
      const entry = WEAPONS.find((item) => item.id === weapon.userData.weaponId);
      if (entry && profile.ownedWeapons.includes(entry.id)) {
        profile.weaponId = entry.id;
        profile.slot = 'melee';
        persist();
        updateHeldMesh();
        refreshHud();
        showToast(`${entry.name} recogido.`);
      } else if (entry) {
        showToast(`Arma disponible en la armería: $${entry.price}.`);
      }
    }
  }
}

function nearestTownWeapon() {
  let nearest = null;
  let distance = 2.1;
  for (const object of townGroup.children) {
    if (!object.userData.weaponId) continue;
    const d = Math.hypot(object.position.x - localRoot.position.x, object.position.z - localRoot.position.z);
    if (d < distance) { nearest = object; distance = d; }
  }
  return nearest;
}

function setAction(name, active) {
  if (name === 'attack') {
    attackHeld = active;
    if (active) attack();
  }
  if (name === 'aim') aimHeld = active;
  if (name === 'reload' && active) reload();
  if (name === 'jump' && active && grounded) {
    crouching = false;
    verticalVelocity = 7.5;
    grounded = false;
  }
  if (name === 'interact' && active) interact();
  if (name === 'parachute') {
    if (active) touchKeys.add('parachute');
    else touchKeys.delete('parachute');
  }
  if (name === 'slide') {
    if (active) {
      touchKeys.add('slide');
      handleCrouchInput();
    } else touchKeys.delete('slide');
  }
  if (name === 'dash') {
    if (active) touchKeys.add('dash');
    else touchKeys.delete('dash');
  }
  if (name === 'slot' && active) selectSlot(SLOTS[(SLOTS.indexOf(profile.slot) + 1) % SLOTS.length]);
  if (name === 'ability' && active) activateAbility();
}

const SLOT_KEYS = {
  Digit1: 'melee', Numpad1: 'melee',
  Digit2: 'gun1', Numpad2: 'gun1',
  Digit3: 'gun2', Numpad3: 'gun2',
  Digit4: 'explosive', Numpad4: 'explosive',
  Digit5: 'heal', Numpad5: 'heal',
};

document.addEventListener('keydown', (event) => {
  keys.add(event.code);
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) event.preventDefault();
  if (event.code === 'KeyE' && !event.repeat) interact();
  if (event.code === 'KeyC' && !event.repeat && !openShopKind && !podiumOpen) handleCrouchInput();
  if (event.code === 'KeyT' && !event.repeat && !openShopKind && vision.rig.weapon) vision.rig.play('inspect', performance.now());
  if (event.code === 'KeyG' && !event.repeat && !openShopKind) {
    vision.rig.play('celebrate', performance.now());
    sounds.playBell();
  }
  if (event.code === 'KeyR') reload();
  if (event.code === 'KeyQ' && !event.repeat && !openShopKind) setAction('attack', true);
  if (event.code === 'KeyF' && !event.repeat && !openShopKind && !podiumOpen) activateAbility();
  if (event.code === 'KeyH' && !event.repeat && !openShopKind && !podiumOpen) activateSpecialty();
  if (SPEC_KEYS[event.code]) {
    event.preventDefault();
    selectSpecialty(SPEC_KEYS[event.code]);
  }
  if (event.code === 'Escape') {
    if (openShopKind) closeShop();
    else if (Boxity.reportEscape() && Boxity.showMenu()) {
      if (document.pointerLockElement) document.exitPointerLock();
    }
  }
  if (SLOT_KEYS[event.code]) selectSlot(SLOT_KEYS[event.code]);
  if (event.code === 'Space' && !event.repeat) {
    crouching = false;
    setAction('jump', true);
  }
});
document.addEventListener('keyup', (event) => {
  keys.delete(event.code);
  if (event.code === 'KeyQ') setAction('attack', false);
});
window.addEventListener('blur', () => { keys.clear(); touchKeys.clear(); aimHeld = false; attackHeld = false; });

let touchUiExplicit = false;
function hasTouchInput() {
  return (navigator.maxTouchPoints ?? 0) > 0 || 'ontouchstart' in window;
}
function refreshTouchUi() {
  document.body.classList.toggle('touch-ui', touchUiExplicit || (hasTouchInput() && window.innerWidth <= 900));
}
window.addEventListener('touchstart', () => {
  if (!hasTouchInput()) return;
  touchUiExplicit = true;
  refreshTouchUi();
}, { passive: true, capture: true });
window.addEventListener('resize', refreshTouchUi);
refreshTouchUi();

canvas.addEventListener('contextmenu', (event) => event.preventDefault());
canvas.addEventListener('mousedown', () => {
  window.focus();
  if (openShopKind || podiumOpen || dying) return;
  if (window.matchMedia?.('(pointer: coarse)')?.matches && !document.pointerLockElement) return;
  if (document.pointerLockElement !== canvas) {
    try {
      const lockRequest = canvas.requestPointerLock();
      lockRequest?.catch?.(() => {});
    } catch {}
  }
});
document.addEventListener('pointerdown', () => window.focus(), { capture: true });
canvas.addEventListener('mousedown', (event) => {
  if (event.button === 0) setAction('attack', true);
  if (event.button === 2) setAction('aim', true);
});
window.addEventListener('mouseup', (event) => {
  if (event.button === 0) setAction('attack', false);
  if (event.button === 2) setAction('aim', false);
});

const movePad = document.querySelector('#move-pad');
const joyKnob = document.querySelector('#joy-knob');
let joyPointer = null;
function setTouchKey(name, active) { if (active) touchKeys.add(name); else touchKeys.delete(name); }
function joyUpdate(event) {
  const rect = movePad.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = event.clientX - cx;
  const dy = event.clientY - cy;
  const max = rect.width / 2;
  const dist = Math.hypot(dx, dy);
  const clamped = Math.min(dist, max);
  const nx = dist > 0 ? dx / dist : 0;
  const ny = dist > 0 ? dy / dist : 0;
  joyKnob.style.transform = `translate(${nx * clamped * 0.6}px, ${ny * clamped * 0.6}px)`;
  const dead = max * 0.22;
  setTouchKey('forward', ny < -dead);
  setTouchKey('back', ny > dead);
  setTouchKey('left', nx < -dead);
  setTouchKey('right', nx > dead);
}
movePad.addEventListener('pointerdown', (event) => { event.preventDefault(); joyPointer = event.pointerId; movePad.setPointerCapture(joyPointer); joyUpdate(event); });
movePad.addEventListener('pointermove', (event) => { if (joyPointer === event.pointerId) joyUpdate(event); });
for (const eventName of ['pointerup', 'pointercancel']) {
  movePad.addEventListener(eventName, (event) => {
    if (joyPointer !== event.pointerId) return;
    joyPointer = null;
    joyKnob.style.transform = 'translate(0, 0)';
    for (const key of ['forward', 'back', 'left', 'right']) touchKeys.delete(key);
  });
}
for (const button of document.querySelectorAll('[data-action]')) {
  const action = button.dataset.action;
  button.addEventListener('pointerdown', (event) => { event.preventDefault(); setAction(action, true); });
  for (const eventName of ['pointerup', 'pointercancel', 'pointerleave']) {
    button.addEventListener(eventName, () => setAction(action, false));
  }
}
for (const button of document.querySelectorAll('[data-supply]')) {
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    if (button.dataset.supply === 'medkit') useUtility(profile.utilityId);
    else useExplosive(profile.explosiveId);
  });
}

let lookPointer = null;
canvas.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') {
    lookPointer = event.pointerId;
    lastPointer = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  }
});
canvas.addEventListener('pointermove', (event) => {
  if (event.pointerId !== lookPointer || !lastPointer) return;
  vision.lookBy(event.clientX - lastPointer.x, event.clientY - lastPointer.y);
  lastPointer = { x: event.clientX, y: event.clientY };
});
canvas.addEventListener('pointerup', (event) => {
  if (event.pointerId === lookPointer) { lookPointer = null; lastPointer = null; }
});

ui.training.addEventListener('click', interact);
ui.portal.addEventListener('click', () => {
  if (zone === 'sky' && (fightOpen || practiceMode) && !dying) launchToTown();
});
ui.shopClose.addEventListener('click', closeShop);
ui.shopLinkAmmo?.addEventListener('click', () => openShop('ammo'));
ui.shopLinkAbilities?.addEventListener('click', () => openShop('abilities'));
ui.dev.hidden = !Boxity.isCreator();
ui.dev.addEventListener('click', () => {
  if (fightOpen) return;
  roomSize = 3;
  refreshHud();
  startFight();
});
ui.rebirth.addEventListener('click', () => {
  if (profile.money < 1500) {
    showToast('Necesitas $1500 para renacer.');
    return;
  }
  profile.money -= 1500;
  profile.rebirths += 1;
  profile.maxHealth += 25;
  profile.health = profile.maxHealth;
  Boxity.reportStats({ wins: profile.rebirths, money: profile.money });
  persist();
  refreshHud();
  showToast('¡Renacimiento! Daño permanente +20% y salud máxima +25.');
});

Boxity.onPlayerJoin(() => {
  roomSize = Math.min(16, roomSize + 1);
  if (roomSize >= 3) startFight();
  else refreshHud();
});
Boxity.onPlayerLeave(() => {
  roomSize = Math.max(1, roomSize - 1);
  refreshHud();
});

document.addEventListener('pointerlockchange', () => {
  if (!document.pointerLockElement) {
    keys.clear();
    attackHeld = false;
    aimHeld = false;
  }
});

Boxity.onMenu(({ open }) => {
  if (open) {
    keys.clear();
    touchKeys.clear();
    attackHeld = false;
    aimHeld = false;
    if (document.pointerLockElement) document.exitPointerLock();
    Boxity.gameplayStop();
  } else {
    Boxity.gameplayStart();
    if (!('ontouchstart' in window) && document.pointerLockElement !== canvas) {
      try {
        const lockRequest = canvas.requestPointerLock();
        lockRequest?.catch?.(() => {});
      } catch {}
    }
  }
});
Boxity.onReset(() => {
  respawn();
  showToast('🔄 Personaje reiniciado: de vuelta al Lobby.');
});
Boxity.onEmote((data) => {
  vision.rig.play('emote', performance.now());
  const remote = typeof data === 'object' && data?.playerId ? (Boxity.getRoomPlayers?.() ?? []).find((entry) => entry.id === data.playerId) : null;
  if (remote?.outfit) Boxity.dressOutfit(remote.outfit);
});
const remoteAvatars = new Map();
async function spawnRemoteAvatar(entry, index) {
  if (!entry?.id || remoteAvatars.has(entry.id) || entry.id === playerData.id) return;
  const spec = specFromAppearance({
    skinColor: entry.skinColor,
    shirtColor: entry.shirtColor,
    sleeveColor: entry.sleeveColor,
    gloveColor: entry.gloveColor,
    pantsColor: entry.pantsColor,
    armScale: entry.armScale,
  });
  const avatar = createAvatar(spec.shirt, spec.skin, spec);
  const angle = (index % 12) * (Math.PI / 6);
  avatar.root.position.set(-38 + Math.sin(angle) * 4.5, 65, Math.cos(angle) * 4.5);
  avatar.root.rotation.y = angle + Math.PI;
  scene.add(avatar.root);
  let shown = avatar;
  try {
    const official = await Boxity.createCharacter(entry.outfit);
    if (official?.isObject3D) {
      official.position.copy(avatar.root.position);
      official.rotation.copy(avatar.root.rotation);
      scene.add(official);
      avatar.root.visible = false;
      shown = { root: official, avatar };
    }
  } catch {}
  remoteAvatars.set(entry.id, shown);
}

try {
  Boxity.onPlayerJoin((remote) => {
    const roster = Boxity.getRoomPlayers?.() ?? [];
    const entry = roster.find((player) => player.id === remote?.id);
    if (entry?.outfit) Boxity.dressOutfit(entry.outfit);
    if (entry) spawnRemoteAvatar(entry, remoteAvatars.size + 1);
    else {
      for (const [index, listed] of roster.entries()) spawnRemoteAvatar(listed, index + 1);
    }
  });
  Boxity.onPlayerLeave((remote) => {
    const id = typeof remote === 'object' ? remote?.id : remote;
    const shown = id ? remoteAvatars.get(id) : null;
    if (shown) {
      scene.remove(shown.root ?? shown.avatar?.root ?? shown);
      remoteAvatars.delete(id);
    }
    remoteTargets.delete(id);
  });
} catch (err) {
  console.warn('[Boxity] room listeners', err);
}

const remoteTargets = new Map();
try {
  Boxity.onPlayerState?.((state) => {
    const id = state?.id;
    if (!id || id === playerData.id) return;
    const position = state.position ?? {};
    remoteTargets.set(id, {
      x: Number(position.x) || 0,
      y: Number(position.y) || 0,
      z: Number(position.z) || 0,
      yaw: Number(state.yaw) || 0,
      crouch: Boolean(state.crouch),
    });
  });
} catch (err) {
  console.warn('[Boxity] onPlayerState', err);
}

function updateRemotes(dt) {
  const blend = Math.min(1, dt * 8);
  for (const [id, shown] of remoteAvatars) {
    const root = shown.root ?? shown.avatar?.root ?? shown;
    const target = remoteTargets.get(id);
    if (!root || !target) continue;
    root.position.lerp(new THREE.Vector3(target.x, target.y, target.z), blend);
    let yawDelta = target.yaw - root.rotation.y;
    yawDelta = Math.atan2(Math.sin(yawDelta), Math.cos(yawDelta));
    root.rotation.y += yawDelta * blend;
    const targetScaleY = target.crouch ? 0.7 : 1;
    root.scale.y += (targetScaleY - root.scale.y) * blend;
  }
}

function applySettings(settings = {}) {
  if (settings.volume !== undefined) sounds.setMasterVolume(settings.volume);
  const music = settings.music ?? settings.musicVolume;
  if (music !== undefined) sounds.setMusicVolume(music);
  const quality = String(settings.quality ?? '').toLowerCase();
  if (quality === 'low') {
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = false;
  } else if (quality === 'medium') {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
  } else if (quality === 'high') {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
  }
  if (settings.sensitivity !== undefined) vision.sensitivity = Number(settings.sensitivity) || 1;
}
try {
  Boxity.onSettings(applySettings);
} catch (err) {
  console.warn('[Boxity] onSettings', err);
}

function reclaimControl() {
  window.focus();
  if (openShopKind || podiumOpen || dying) return;
  if (window.matchMedia?.('(pointer: coarse)')?.matches) return;
  if (document.pointerLockElement === canvas) return;
  try {
    const lockRequest = canvas.requestPointerLock();
    lockRequest?.catch?.(() => {});
  } catch {}
}
window.focus();
reclaimControl();

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();
updateHeldMesh();
refreshHud();

const clock = new THREE.Clock();
const coverSpots = [];
for (const collider of boxColliders) {
  if (collider.bottom !== 0 || collider.top < 1.0 || collider.top > 2.6) continue;
  const cx = (collider.minX + collider.maxX) / 2;
  const cz = (collider.minZ + collider.maxZ) / 2;
  const w = (collider.maxX - collider.minX) / 2 + 0.85;
  const d = (collider.maxZ - collider.minZ) / 2 + 0.85;
  coverSpots.push({ x: cx + w, z: cz }, { x: cx - w, z: cz }, { x: cx, z: cz + d }, { x: cx, z: cz - d });
}

function findCoverSpot(fromPos, threatPos, maxDistance = 24) {
  let best = null;
  let bestScore = Infinity;
  for (const spot of coverSpots) {
    const selfDistance = Math.hypot(spot.x - fromPos.x, spot.z - fromPos.z);
    if (selfDistance > maxDistance) continue;
    const threatDistance = Math.hypot(spot.x - threatPos.x, spot.z - threatPos.z);
    if (threatDistance < 5.5) continue;
    const score = selfDistance - Math.min(threatDistance, 28) * 0.55;
    if (score < bestScore) {
      bestScore = score;
      best = spot;
    }
  }
  return best;
}

function moveBotToward(bot, targetX, targetZ, speed, dt, now) {
  const pos = bot.root.position;
  let dx = targetX - pos.x;
  let dz = targetZ - pos.z;
  const distance = Math.hypot(dx, dz) || 1;
  const beforeX = pos.x;
  const beforeZ = pos.z;
  if (now < bot.detourUntil) {
    dx = bot.detourX;
    dz = bot.detourZ;
  } else {
    dx /= distance;
    dz /= distance;
  }
  pos.x += dx * speed * dt;
  pos.z += dz * speed * dt;
  pos.x = THREE.MathUtils.clamp(pos.x, -45, 45);
  pos.z = THREE.MathUtils.clamp(pos.z, -45, 45);
  resolveCollisions(pos);
  const moved = Math.hypot(pos.x - beforeX, pos.z - beforeZ);
  if (speed * dt > 0.001 && moved < speed * dt * 0.25 && now >= bot.detourUntil) {
    const side = bot.strafePhase > Math.PI ? 1 : -1;
    const nx = (targetX - pos.x) / (distance || 1);
    const nz = (targetZ - pos.z) / (distance || 1);
    bot.detourX = -nz * side;
    bot.detourZ = nx * side;
    bot.detourUntil = now + 850;
  }
  pos.y = floorAt(pos.x, pos.z);
  return distance;
}

function updateBotVisual(bot, now, dt) {
  const kTarget = bot.state === 'cover' ? 0.72 : 1;
  bot.visK = (bot.visK ?? 1) + (kTarget - (bot.visK ?? 1)) * Math.min(1, dt * 7);
  const k = bot.visK;
  bot.body.scale.y = k;
  bot.body.position.y = 0.35 + 0.68 * k + (bot.state === 'heal' ? Math.abs(Math.sin(now / 130)) * 0.06 : 0);
  bot.head.position.y = 0.55 + 1.25 * k;
  bot.bar.group.position.y = 2.35 - (1 - k) * 0.55;
  for (const leg of bot.legs) leg.visible = k > 0.92;
  const reloading = bot.state === 'reload' || bot.state === 'swap';
  const throwT = bot.state === 'throw' ? Math.max(0, 1 - (bot.stateUntil - now) / 700) : 0;
  if (bot.weaponMesh) {
    const tiltTarget = reloading ? 0.2 + Math.sin(now / 85) * 0.3 : 0.2 + throwT * 0.55;
    bot.weaponMesh.rotation.x += (tiltTarget - bot.weaponMesh.rotation.x) * Math.min(1, dt * 10);
    const weaponY = 1.12 - (1 - k) * 0.34 - throwT * 0.12;
    bot.weaponMesh.position.y += (weaponY - bot.weaponMesh.position.y) * Math.min(1, dt * 10);
  }
  bot.body.material.color.setHex(bot.state === 'heal' ? 0x4ade80 : (bot.displayColor ?? bot.baseColor ?? 0xb94f51));
}

function botAcquireTarget(bot, now) {
  let best = null;
  let bestDistance = Infinity;
  if (!abilityActive('ghost', now) && !(profile.gameMode === 'teams' && bot.team === 'red')) {
    const distance = Math.hypot(localRoot.position.x - bot.root.position.x, localRoot.position.z - bot.root.position.z);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = { isPlayer: true, x: localRoot.position.x, y: localRoot.position.y, z: localRoot.position.z };
    }
  }
  for (const other of others) {
    if (other === bot || !other.alive) continue;
    if (profile.gameMode === 'teams' && other.team === bot.team) continue;
    const distance = Math.hypot(other.root.position.x - bot.root.position.x, other.root.position.z - bot.root.position.z);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = { isPlayer: false, bot: other, x: other.root.position.x, y: other.root.position.y, z: other.root.position.z };
    }
  }
  if (best?.isPlayer && abilityState.data.decoy) {
    best = { ...best, x: abilityState.data.decoy.position.x, z: abilityState.data.decoy.position.z };
  }
  return best;
}

function botCombat(bot, target, distance, now, dt) {
  bot.root.rotation.y = Math.atan2(target.x - bot.root.position.x, target.z - bot.root.position.z);
  const def = WEAPON_BY_ID[bot.weaponId];
  if (bot.ranged) {
    const perpX = -(target.z - bot.root.position.z);
    const perpZ = target.x - bot.root.position.x;
    const perpLength = Math.hypot(perpX, perpZ) || 1;
    const sway = Math.sin(now / 430 + bot.strafePhase);
    bot.root.position.x = THREE.MathUtils.clamp(bot.root.position.x + (perpX / perpLength) * sway * dt * 2.3, -45, 45);
    bot.root.position.z = THREE.MathUtils.clamp(bot.root.position.z + (perpZ / perpLength) * sway * dt * 2.3, -45, 45);
    resolveCollisions(bot.root.position);
    bot.root.position.y = floorAt(bot.root.position.x, bot.root.position.z);
    if (bot.magLeft <= 0) {
      bot.state = 'reload';
      bot.stateUntil = now + 1700;
      bot.reloadUntil = bot.stateUntil;
      return;
    }
    if (bot.burstLeft <= 0) {
      if (now >= bot.nextShot) {
        bot.burstLeft = 3 + Math.floor(Math.random() * 3);
        bot.nextShot = now + 550 + Math.random() * 450;
      }
      return;
    }
    if (now >= bot.nextShot) {
      bot.burstLeft -= 1;
      bot.magLeft -= 1;
      bot.nextShot = now + Math.max(160, def?.fireRate ?? 400);
      bot.lastShotAt = now;
      spawnTracer(
        bot.root.position.clone().setY(bot.root.position.y + 1.3),
        new THREE.Vector3(target.x, (target.y ?? 0) + 1.2, target.z),
      );
      if (target.isPlayer) {
        if (!abilityState.data.decoy) takeDamage(bot.damage, bot.root.position);
      } else {
        damageBot(target.bot, bot.damage, now, bot);
      }
    }
  } else if (distance > 1.75) {
    moveBotToward(bot, target.x, target.z, 2.4, dt, now);
  } else if (now >= bot.nextAttack) {
    bot.nextAttack = now + (def?.cooldown ?? 900) + 300;
    if (target.isPlayer) {
      if (!abilityState.data.decoy) takeDamage(bot.damage, bot.root.position);
    } else {
      damageBot(target.bot, bot.damage, now, bot);
    }
  }
}

function botThrowGrenade(bot, target, now) {
  const startX = bot.root.position.x;
  const startZ = bot.root.position.z;
  const startY = bot.root.position.y + 1.4;
  const distance = Math.hypot(target.x - startX, target.z - startZ);
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mat(0x3d5240));
  mesh.position.set(startX, startY, startZ);
  scene.add(mesh);
  botGrenades.push({
    mesh,
    startX,
    startY,
    startZ,
    endX: THREE.MathUtils.clamp(target.x + (Math.random() - 0.5) * 2, -45, 45),
    endZ: THREE.MathUtils.clamp(target.z + (Math.random() - 0.5) * 2, -45, 45),
    startedAt: now,
    flightMs: 550 + distance * 45,
    team: bot.team,
    thrower: bot,
  });
}

function updateBotGrenades(dt, now) {
  for (let index = botGrenades.length - 1; index >= 0; index -= 1) {
    const grenade = botGrenades[index];
    const t = Math.min(1, (now - grenade.startedAt) / grenade.flightMs);
    grenade.mesh.position.x = grenade.startX + (grenade.endX - grenade.startX) * t;
    grenade.mesh.position.z = grenade.startZ + (grenade.endZ - grenade.startZ) * t;
    const ground = floorAt(grenade.endX, grenade.endZ);
    grenade.mesh.position.y = grenade.startY + Math.sin(t * Math.PI) * (2.4 + t * 3) - t * Math.max(0, grenade.startY - ground);
    grenade.mesh.rotation.x += dt * 9;
    if (t < 1) continue;
    scene.remove(grenade.mesh);
    grenade.mesh.geometry.dispose();
    grenade.mesh.material.dispose();
    botGrenades.splice(index, 1);
    spawnExplosion(grenade.endX, ground, grenade.endZ);
    const radius = 3.4;
    const damage = 45;
    for (const opponent of others) {
      if (!opponent.alive || opponent === grenade.thrower) continue;
      if (profile.gameMode === 'teams' && opponent.team === grenade.team) continue;
      if (Math.hypot(opponent.root.position.x - grenade.endX, opponent.root.position.z - grenade.endZ) <= radius) {
        damageBot(opponent, damage, now, grenade.thrower);
      }
    }
    const friendlyPlayer = profile.gameMode === 'teams' && grenade.team === 'red';
    if (!friendlyPlayer
      && Math.hypot(localRoot.position.x - grenade.endX, localRoot.position.z - grenade.endZ) <= radius) {
      takeDamage(damage, new THREE.Vector3(grenade.endX, ground, grenade.endZ));
    }
  }
}

function updateBots(dt, now) {
  if (zone !== 'town' || (!fightOpen && !practiceMode)) return;
  const smokePos = abilityState.data.smokePos;
  for (const bot of others) {
    bot.bar.group.lookAt(camera.position);
    const ratio = Math.max(0, Math.min(1, bot.health / bot.maxHealth));
    bot.bar.fill.scale.x = Math.max(ratio, 0.001);
    bot.bar.fill.position.x = -(1 - ratio) * 0.53;
    if (!bot.alive) {
      if (now >= bot.respawnAt) {
        bot.alive = true;
        bot.health = bot.maxHealth;
        bot.healsLeft = 1;
        bot.state = null;
        bot.coverSpot = null;
        bot.band = -1;
        bot.lastHitAt = 0;
        bot.burstLeft = 0;
        bot.magLeft = WEAPON_BY_ID[bot.weaponId]?.mag ?? 12;
        bot.root.visible = true;
        bot.root.position.set(Math.random() * 18 - 9, 0, -Math.random() * 16 - 4);
      }
      continue;
    }
    updateBotVisual(bot, now, dt);
    if (bot.stunnedUntil > now) continue;
    if (smokePos && Math.hypot(bot.root.position.x - smokePos.x, bot.root.position.z - smokePos.z) < 8) continue;

    const target = botAcquireTarget(bot, now);

    if (bot.state === 'heal' || bot.state === 'reload' || bot.state === 'swap' || bot.state === 'throw') {
      if (now < bot.stateUntil) {
        if (bot.state === 'reload' && bot.coverSpot
          && Math.hypot(bot.coverSpot.x - bot.root.position.x, bot.coverSpot.z - bot.root.position.z) > 1.4) {
          moveBotToward(bot, bot.coverSpot.x, bot.coverSpot.z, 3.4, dt, now);
        }
        if (target) bot.root.rotation.y = Math.atan2(target.x - bot.root.position.x, target.z - bot.root.position.z);
        continue;
      }
      if (bot.state === 'heal') {
        bot.health = Math.min(bot.maxHealth, bot.health + 40);
        bot.healsLeft -= 1;
      }
      if (bot.state === 'reload' || bot.state === 'swap') {
        bot.magLeft = WEAPON_BY_ID[bot.weaponId]?.mag ?? 12;
      }
      bot.state = null;
      bot.coverSpot = null;
    }

    if (bot.state === 'cover') {
      if (now >= bot.coverUntil) {
        bot.state = null;
        bot.coverSpot = null;
      } else if (bot.coverSpot) {
        const spotDistance = Math.hypot(bot.coverSpot.x - bot.root.position.x, bot.coverSpot.z - bot.root.position.z);
        if (spotDistance > 1.5) {
          moveBotToward(bot, bot.coverSpot.x, bot.coverSpot.z, 3.6, dt, now);
        } else if (target) {
          const realDistance = Math.hypot(target.x - bot.root.position.x, target.z - bot.root.position.z);
          const range = WEAPON_BY_ID[bot.weaponId]?.range ?? 40;
          if (realDistance <= range) botCombat(bot, target, realDistance, now, dt);
        }
      }
      continue;
    }

    if (!target) continue;
    const distance = Math.hypot(target.x - bot.root.position.x, target.z - bot.root.position.z);

    if (bot.healsLeft > 0 && bot.health < bot.maxHealth * 0.45) {
      const spot = findCoverSpot(bot.root.position, { x: target.x, z: target.z });
      if (spot && Math.hypot(spot.x - bot.root.position.x, spot.z - bot.root.position.z) > 1.4) {
        moveBotToward(bot, spot.x, spot.z, 3.6, dt, now);
        continue;
      }
      bot.state = 'heal';
      bot.stateUntil = now + 2000;
      continue;
    }

    const band = distance < 3.2 ? 0 : distance < 9 ? 1 : distance < 30 ? 2 : 3;
    if (band !== bot.band && now >= bot.swapUntil) {
      bot.band = band;
      botEquipWeapon(bot, botPickWeapon(bot, band), now);
      continue;
    }

    const recentlyHit = now - (bot.lastHitAt ?? 0) < 2200;
    const needsReload = bot.ranged && bot.magLeft <= 0;
    if ((recentlyHit || needsReload) && now >= bot.reloadUntil) {
      const spot = findCoverSpot(bot.root.position, { x: target.x, z: target.z });
      if (spot) {
        bot.coverSpot = spot;
        if (needsReload) {
          bot.state = 'reload';
          bot.stateUntil = now + 1900;
          bot.reloadUntil = bot.stateUntil;
        } else {
          bot.state = 'cover';
          bot.coverUntil = now + 1500;
        }
        continue;
      }
      if (needsReload) {
        bot.state = 'reload';
        bot.stateUntil = now + 1900;
        bot.reloadUntil = bot.stateUntil;
        continue;
      }
    }

    if (now >= bot.grenadeAt && distance < 26 && distance > 6) {
      bot.grenadeAt = now + 9000 + Math.random() * 6000;
      botThrowGrenade(bot, target, now);
      bot.state = 'throw';
      bot.stateUntil = now + 650;
      continue;
    }

    const stopDistance = bot.ranged ? Math.min(20, (WEAPON_BY_ID[bot.weaponId]?.range ?? 40) * 0.45) : 1.65;
    let chaseSpeed = 2.5;
    if (abilityActive('frost', now) && distance <= 6) chaseSpeed *= 0.3;
    if (distance > stopDistance) {
      moveBotToward(bot, target.x, target.z, chaseSpeed, dt, now);
      bot.root.rotation.y = Math.atan2(target.x - bot.root.position.x, target.z - bot.root.position.z);
    } else {
      botCombat(bot, target, distance, now, dt);
    }
  }
}

function frameUpdate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now();
  if (dying) {
    if (!deathStartAt || now - deathStartAt > 3000) {
      dying = false;
      camera.rotation.z = 0;
      deathOverlay.classList.remove('active');
      deathOverlay.style.opacity = '0';
      if (vision.rig.rig) vision.rig.rig.visible = true;
      respawn();
      return;
    }
    const fallT = Math.min(1, (now - deathStartAt) / 1100);
    const ease = fallT * fallT * (3 - 2 * fallT);
    camera.rotation.z = ease * 0.5;
    camera.position.y = Math.max(0.42, camera.position.y - dt * 1.15);
    deathOverlay.style.opacity = String(Math.min(1, fallT * 1.35));
    renderer.render(scene, camera);
    if (now - deathStartAt >= 1800) {
      dying = false;
      camera.rotation.z = 0;
      deathOverlay.classList.remove('active');
      deathOverlay.style.opacity = '0';
      if (vision.rig.rig) vision.rig.rig.visible = true;
      respawn();
    }
    return;
  }
  const movingForward = keys.has('KeyW') || keys.has('ArrowUp') || touchKeys.has('forward');
  const movingBack = keys.has('KeyS') || keys.has('ArrowDown') || touchKeys.has('back');
  const movingLeft = keys.has('KeyA') || keys.has('ArrowLeft') || touchKeys.has('left');
  const movingRight = keys.has('KeyD') || keys.has('ArrowRight') || touchKeys.has('right');
  const forward = Number(movingForward) - Number(movingBack);
  const sideways = Number(movingRight) - Number(movingLeft);
  const gunHeld = currentGun();
  adsActive = (aimHeld || keys.has('KeyE')) && Boolean(gunHeld) && zone === 'town' && !openShopKind;
  const sprinting = (keys.has('ShiftLeft') || keys.has('ShiftRight')) && (forward !== 0 || sideways !== 0) && !adsActive;
  const speed = 5.5 * (sprinting ? 1.45 : 1) * (now < energyUntil ? 1.35 : 1) * (abilityActive('godmode', now) ? 1.25 : 1) * (crouching ? 0.55 : 1);
  const crosshairGap = Math.round(Math.max(3, 4 + (Math.abs(forward) + Math.abs(sideways)) * 2.5 + (sprinting ? 4 : 0) + (vision.rig.smoothKick ?? 0) * 9 - (adsActive ? 3 : 0)));
  if (ui.crosshair) ui.crosshair.style.setProperty('--gap', `${crosshairGap}px`);
  const length = Math.hypot(forward, sideways) || 1;
  const yaw = vision.yaw;
  const moveX = (-Math.sin(yaw) * forward + Math.cos(yaw) * sideways) / length;
  const moveZ = (-Math.cos(yaw) * forward - Math.sin(yaw) * sideways) / length;
  if (now - slideRequestAt < 160 && trySlide(mov, now, { grounded, sprinting })) {
    mov.slideDir = moveX || moveZ ? { x: moveX, z: moveZ } : { x: -Math.sin(yaw), z: -Math.cos(yaw) };
    sounds.playSlide();
    slideRequestAt = 0;
    vision.rig.dashLean = Math.sign(sideways || forward * 0.2) || 1;
  }
  const sliding = now < mov.slideUntil;
  if (sliding) {
    localRoot.position.x += mov.slideDir.x * SLIDE_SPEED * dt;
    localRoot.position.z += mov.slideDir.z * SLIDE_SPEED * dt;
  } else {
    localRoot.position.x += moveX * speed * dt;
    localRoot.position.z += moveZ * speed * dt;
  }
  if ((keys.has('KeyV') || touchKeys.has('dash')) && tryDash(mov, now)) {
    const dashLength = Math.hypot(forward, sideways) || 1;
    mov.dashDir = forward || sideways
      ? { x: (-Math.sin(yaw) * forward + Math.cos(yaw) * sideways) / dashLength, z: (-Math.cos(yaw) * forward - Math.sin(yaw) * sideways) / dashLength }
      : { x: -Math.sin(yaw), z: -Math.cos(yaw) };
    sounds.playDash();
    vision.rig.dashLean = Math.sign(sideways || 1);
  }
  if (now < mov.dashUntil) {
    localRoot.position.x += mov.dashDir.x * DASH_SPEED * dt;
    localRoot.position.z += mov.dashDir.z * DASH_SPEED * dt;
  }
  const cameraTargetY = sliding ? 0.95 : (crouching ? 1.05 : 1.62);
  if (Math.abs(camera.position.y - cameraTargetY) > 0.01) {
    camera.position.y += (cameraTargetY - camera.position.y) * Math.min(1, dt * 9);
  }
  if (zone === 'town') {
    localRoot.position.x = THREE.MathUtils.clamp(localRoot.position.x, -90, 90);
    localRoot.position.z = THREE.MathUtils.clamp(localRoot.position.z, -90, 90);
    resolveCollisions(localRoot.position);
    const ground = floorAt(localRoot.position.x, localRoot.position.z);
    const wantsParachute = keys.has('KeyE') || touchKeys.has('parachute');
    parachuteActive = wantsParachute && !grounded && verticalVelocity < 0 && localRoot.position.y > ground + 0.5;
    parachute.visible = parachuteActive;
    if (parachuteActive) parachute.rotation.z = Math.sin(now / 260) * 0.07;
    if (localRoot.position.y > ground || verticalVelocity > 0) {
      if (!parachuteActive) fallPeakY = Math.max(fallPeakY, localRoot.position.y);
      verticalVelocity = parachuteActive ? -4.5 : verticalVelocity - 18 * dt;
      localRoot.position.y += verticalVelocity * dt;
      grounded = false;
      if (localRoot.position.y <= ground) {
        localRoot.position.y = ground;
        verticalVelocity = 0;
        grounded = true;
        parachute.visible = false;
        fallPeakY = ground;
        if (parachuteActive) showToast('🪂 Aterrizaje suave y seguro: 0 de daño.');
        safeFall = false;
      }
    } else {
      localRoot.position.y = ground;
      verticalVelocity = 0;
      grounded = true;
      fallPeakY = ground;
    }
  } else {
    localRoot.position.x = THREE.MathUtils.clamp(localRoot.position.x, -57.2, 8.4);
    const skyZLimit = localRoot.position.x > -8.5 ? 8.4 : 12.4;
    localRoot.position.z = THREE.MathUtils.clamp(localRoot.position.z, -skyZLimit, skyZLimit);
    resolveCollisions(localRoot.position);
    const ground = 65;
    if (localRoot.position.y > ground || verticalVelocity > 0) {
      verticalVelocity -= 18 * dt;
      localRoot.position.y += verticalVelocity * dt;
      if (localRoot.position.y <= ground) {
        localRoot.position.y = ground;
        verticalVelocity = 0;
        grounded = true;
      } else grounded = false;
    } else {
      localRoot.position.y = ground;
      grounded = true;
    }
  }
  if (zone === 'sky' && (fightOpen || practiceMode)
    && Math.hypot(localRoot.position.x - 8.4, localRoot.position.z) < 3.0
    && now - ringHintAt > 4500) {
    ringHintAt = now;
    showToast('🟡 [E] Saltar al Pueblo');
  }

  if (grounded && !wasGrounded) vision.rig.play('land', now);
  wasGrounded = grounded;
  vision.setAim(adsActive);
  vision.setScope(adsActive && Boolean(gunHeld?.id === 'sniper'));
  const sway = vision.getSway();
  vision.rig.swayX = sway.x;
  vision.rig.swayY = sway.y;
  vision.updateView(dt, sprinting);
  vision.rig.ads += ((adsActive ? 1 : 0) - vision.rig.ads) * Math.min(1, dt * 10);
  vision.rig.bob = sprinting ? 1 : 0;
  const moveInput = Math.min(1, Math.hypot(forward, sideways));
  const moveTarget = grounded && moveInput > 0 ? (sprinting ? 1.6 : 1) : 0;
  vision.rig.move += (moveTarget - vision.rig.move) * Math.min(1, dt * 9);
  vision.rig.crouch = (vision.rig.crouch ?? 0) + ((crouching ? 1 : 0) - (vision.rig.crouch ?? 0)) * Math.min(1, dt * 8);
  vision.rig.air = (vision.rig.air ?? 0) + ((grounded ? 0 : 1) - (vision.rig.air ?? 0)) * Math.min(1, dt * 6);
  vision.rig.update(now);
  if (zone === 'sky') sounds.startRotor();
  heliRotorMain.rotation.y += dt * 26;
  heliRotorTail.rotation.x += dt * 44;
  heliBlue.main.rotation.y += dt * 26;
  heliBlue.tail.rotation.x += dt * 44;
  updateBots(dt, now);
  updateBotGrenades(dt, now);
  updateBombs(dt, now);
  updateFireZones(dt, now);
  updateDeployCountdown(now);
  updateRound(now);
  updateAbility(now);
  updateDeployables(dt, now);
  updateScout(now);
  updateMarkers(now);
  updateMinimap(now);
  refreshAbilityHud(now);
  jumpRing.scale.setScalar(1 + Math.sin(now / 300) * 0.04);
  if (abilityRing.visible) abilityRing.rotation.z += dt * 1.5;
  const autoGun = currentGun();
  if (attackHeld && autoGun?.auto) shoot(autoGun);
  if (reloading && now >= reloadDoneAt) {
    reloading = false;
    vision.rig.play('idle', now);
    const gun = autoGun;
    if (gun?.type === 'gun') {
      const ammo = profile.ammo[gun.id];
      const taken = Math.min(gun.mag - ammo.mag, ammo.reserve);
      ammo.mag += taken;
      ammo.reserve -= taken;
      persist();
    }
  }
  for (let index = activeFlashes.length - 1; index >= 0; index -= 1) {
    const entry = activeFlashes[index];
    if (now >= entry.until) {
      entry.mesh.visible = false;
      activeFlashes.splice(index, 1);
    }
  }
  for (let index = tracers.length - 1; index >= 0; index -= 1) {
    const tracer = tracers[index];
    if (now >= tracer.expires) {
      scene.remove(tracer.line);
      tracer.line.geometry.dispose();
      tracer.line.material.dispose();
      tracers.splice(index, 1);
    } else {
      tracer.line.material.opacity = Math.max(0, (tracer.expires - now) / 90) * 0.9;
    }
  }
  for (let index = visualEffects.length - 1; index >= 0; index -= 1) {
    const effect = visualEffects[index];
    if (now >= effect.expires) {
      scene.remove(effect.mesh);
      effect.mesh.geometry.dispose();
      if (!effect.sharedMaterial) effect.mesh.material.dispose();
      visualEffects.splice(index, 1);
    } else {
      if (effect.growScale > 1) effect.mesh.scale.addScalar((effect.growScale - 1) * dt * 4);
      if (effect.fade) effect.mesh.material.opacity = Math.max(0, effect.mesh.material.opacity - dt * effect.fade);
      if (effect.velocity) {
        effect.velocity.y -= (effect.gravity ?? 9) * dt;
        effect.mesh.position.addScaledVector(effect.velocity, dt);
        effect.mesh.rotation.x += effect.spin.x * dt;
        effect.mesh.rotation.y += effect.spin.y * dt;
        effect.mesh.rotation.z += effect.spin.z * dt;
      }
      if (effect.mesh.material.transparent) effect.mesh.material.opacity = Math.max(0, effect.mesh.material.opacity - dt * 1.4);
    }
  }
  updateRemotes(dt);
  if (now - lastStateSent > 100) {
    Boxity.sendPlayerState({
      id: playerData?.id,
      position: { x: localRoot.position.x, y: localRoot.position.y, z: localRoot.position.z },
      health: profile.health,
      zone,
      yaw: vision.yaw,
      crouch: crouching,
      shooting: attackHeld,
      weaponId: profile.weaponId,
    });
    lastStateSent = now;
  }
  renderer.render(scene, camera);
}

function enforceFirstPersonCamera() {
  if (camera.parent !== localRoot) {
    localRoot.add(camera);
    camera.position.set(0, 1.62, 0);
    camera.rotation.set(0, 0, 0, 'YXZ');
  }
  if (camera.position.x !== 0 || camera.position.z !== 0) {
    camera.position.x = 0;
    camera.position.z = 0;
  }
  if (camera.position.y < 0.3 || camera.position.y > 2.2) camera.position.y = 1.62;
  if (camera.rotation.z !== 0 && !dying) camera.rotation.z = 0;
  if (!Number.isFinite(camera.position.x + camera.position.y + camera.position.z)) {
    camera.position.set(0, 1.62, 0);
    camera.rotation.set(0, 0, 0, 'YXZ');
  }
  if (vision.rig?.rig && !vision.rig.rig.visible) vision.rig.rig.visible = true;
}

function animate() {
  requestAnimationFrame(animate);
  enforceFirstPersonCamera();
  try {
    frameUpdate();
  } catch (err) {
    console.warn('[LuchaLibre] frame error', err);
    try {
      renderer.render(scene, camera);
    } catch {}
  }
}
animate();