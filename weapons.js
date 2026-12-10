import * as THREE from 'three';

const matCache = new Map();

function mat(spec) {
  const key = spec.join('-');
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({
      color: spec[0],
      metalness: spec[1],
      roughness: spec[2],
    }));
  }
  return matCache.get(key);
}

const BLUED = [0x252c35, 0.92, 0.3];
const DARKSTEEL = [0x14181d, 0.88, 0.34];
const STEEL = [0x7d858d, 0.85, 0.28];
const WOOD = [0x8a5a2b, 0.12, 0.62];
const WOODDARK = [0x5b3a1c, 0.1, 0.68];
const POLYMER = [0x2a2e33, 0.18, 0.72];
const BRONZE = [0xc9962f, 0.95, 0.26];
const RED = [0xc03a2b, 0.4, 0.5];
const LENS = [0x6fd3ff, 0.6, 0.15];
const GLOWSKIN = [0xf0d2b3, 0.05, 0.85];

const glowCache = new Map();
function glow(color) {
  if (!glowCache.has(color)) {
    glowCache.set(color, new THREE.MeshBasicMaterial({ color }));
  }
  return glowCache.get(color);
}

function box(group, size, partMaterial, position) {
  const part = new THREE.Mesh(new THREE.BoxGeometry(...size), partMaterial);
  part.position.set(...position);
  group.add(part);
  return part;
}

function tube(group, radiusTop, radiusBottom, length, partMaterial, position, axis = 'z') {
  const part = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, length, 12), partMaterial);
  if (axis === 'z') part.rotation.x = Math.PI / 2;
  else if (axis === 'x') part.rotation.z = Math.PI / 2;
  part.position.set(...position);
  group.add(part);
  return part;
}

function ball(group, radius, partMaterial, position, scaleZ = 1) {
  const part = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), partMaterial);
  part.position.set(...position);
  part.scale.z = scaleZ;
  group.add(part);
  return part;
}

function dot(group, color, position) {
  const part = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 5), glow(color));
  part.position.set(...position);
  group.add(part);
  return part;
}

function storePart(group, key, mesh) {
  group.userData[key] = mesh;
  group.userData[`${key}Home`] = mesh.position.clone();
}

function addFlash(group, z) {
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.95 }),
  );
  flash.position.set(0, 0, z);
  flash.scale.set(1, 1, 1.9);
  flash.visible = false;
  group.add(flash);
  group.userData.flash = flash;
}

function addEject(group, x, y, z) {
  const eject = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.02), glow(0xffe27a));
  eject.position.set(x, y, z);
  eject.visible = false;
  group.add(eject);
  group.userData.eject = eject;
}

function pistolSights(frame, frontZ, rearZ, color = 0x7cff6b) {
  const front = box(frame, [0.014, 0.024, 0.018], mat(DARKSTEEL), [0, 0.085, frontZ]);
  dot(front, color, [0, 0.013, 0]);
  box(frame, [0.055, 0.018, 0.02], mat(DARKSTEEL), [0, 0.082, rearZ]);
  dot(frame, 0xff5555, [0.014, 0.095, rearZ + 0.006]);
  dot(frame, 0xff5555, [-0.014, 0.095, rearZ + 0.006]);
}

function pistolGrip(group, material, x = 0, z = 0.03) {
  const grip = box(group, [0.05, 0.19, 0.075], material, [x, -0.115, z]);
  grip.rotation.x = 0.22;
  box(group, [0.052, 0.1, 0.02], mat(BRONZE), [x, -0.075, z + 0.038]).rotation.x = 0.22;
  box(group, [0.052, 0.06, 0.015], mat(BRONZE), [x, -0.175, z - 0.03]).rotation.x = 0.22;
  box(group, [0.038, 0.02, 0.09], mat(DARKSTEEL), [x, -0.215, z + 0.005]);
  for (const ridge of [-0.05, -0.02, 0.01, 0.04]) {
    box(group, [0.056, 0.012, 0.01], mat(DARKSTEEL), [x, -0.13 + ridge * 0.6, z + 0.005 + ridge * 0.35]).rotation.x = 0.22;
  }
  const trigger = box(group, [0.014, 0.045, 0.016], mat(STEEL), [x, -0.045, z - 0.055]);
  box(group, [0.02, 0.065, 0.008], mat(STEEL), [x, -0.05, z - 0.085]);
  box(group, [0.02, 0.026, 0.03], mat(STEEL), [x, -0.012, z - 0.075]);
  return grip;
}

function makePistol() {
  const group = new THREE.Group();
  const frame = new THREE.Group();
  box(frame, [0.042, 0.055, 0.3], mat(POLYMER), [0, -0.01, -0.02]);
  box(frame, [0.036, 0.02, 0.34], mat(DARKSTEEL), [0, 0.042, -0.03]);
  pistolGrip(group, mat(POLYMER));
  addEject(frame, 0.03, 0.055, 0.05);

  const slide = new THREE.Group();
  box(slide, [0.05, 0.055, 0.36], mat(BLUED), [0, 0.068, -0.04]);
  tube(slide, 0.016, 0.016, 0.05, mat(DARKSTEEL), [0, 0.062, -0.24]);
  const bore = tube(slide, 0.011, 0.011, 0.04, glow(0x0a0a0a), [0, 0.062, -0.252]);
  bore.rotation.x = 0;
  for (let serration = 0; serration < 5; serration += 1) {
    box(slide, [0.056, 0.04, 0.006], mat(DARKSTEEL), [0, 0.068, 0.1 + serration * 0.016]);
  }
  pistolSights(slide, -0.2, 0.09);
  storePart(frame, 'slide', slide);

  const magazine = new THREE.Group();
  box(magazine, [0.034, 0.16, 0.06], mat(STEEL), [0, -0.12, 0.045]);
  box(magazine, [0.04, 0.016, 0.07], mat(BRONZE), [0, -0.205, 0.05]);
  for (const hole of [0.02, -0.01, -0.04]) {
    box(magazine, [0.038, 0.012, 0.02], glow(0x222222), [0, hole, 0.045]);
  }
  storePart(group, 'magazine', magazine);

  group.add(frame);
  addFlash(group, -0.29);
  return group;
}

function makeRevolver() {
  const group = new THREE.Group();
  const frame = new THREE.Group();
  box(frame, [0.04, 0.055, 0.16], mat(BLUED), [0, 0.05, -0.02]);
  box(frame, [0.03, 0.03, 0.14], mat(STEEL), [0, 0.09, -0.01]);
  tube(frame, 0.018, 0.018, 0.34, mat(STEEL), [0, 0.075, -0.26]);
  tube(frame, 0.02, 0.02, 0.3, mat(BLUED), [0, 0.098, -0.24]);
  box(frame, [0.012, 0.026, 0.016], mat(DARKSTEEL), [0, 0.128, -0.4]);
  dot(frame, 0xff5555, [0, 0.143, -0.4]);
  box(frame, [0.045, 0.014, 0.03], mat(BRONZE), [0, 0.02, -0.24]);
  tube(frame, 0.008, 0.008, 0.12, mat(STEEL), [0, 0.028, -0.22]);
  box(frame, [0.014, 0.05, 0.014], mat(STEEL), [0, 0.0, 0.0]);
  addEject(frame, 0.028, 0.06, 0.03);

  const drum = new THREE.Group();
  const cylinder = tube(drum, 0.05, 0.05, 0.1, mat(DARKSTEEL), [0, 0.05, -0.12], 'y');
  cylinder.rotation.z = Math.PI / 2;
  for (let chamber = 0; chamber < 6; chamber += 1) {
    const angle = (chamber / 6) * Math.PI * 2;
    const chamberHole = tube(drum, 0.016, 0.016, 0.104, glow(0x080808),
      [0, 0.05 + Math.cos(angle) * 0.03, -0.12 + Math.sin(angle) * 0.03], 'y');
    chamberHole.rotation.z = Math.PI / 2;
    const flute = box(drum, [0.104, 0.008, 0.012], mat(BRONZE),
      [0.052, 0.05 + Math.cos(angle + 0.5) * 0.03, -0.12 + Math.sin(angle + 0.5) * 0.03]);
    flute.rotation.x = -angle;
  }
  drum.userData.spin = cylinder;
  group.add(drum);
  group.userData.drum = drum;

  const hammer = box(frame, [0.012, 0.05, 0.02], mat(STEEL), [0, 0.105, 0.04]);
  hammer.rotation.x = -0.3;
  pistolGrip(group, mat(WOODDARK), 0, 0.05);
  group.add(frame);
  addFlash(group, -0.46);
  return group;
}

function miniPistol(mirror = false) {
  const group = new THREE.Group();
  const side = mirror ? -1 : 1;
  box(group, [0.038, 0.05, 0.26], mat(POLYMER), [0, -0.01, -0.02]);
  const slide = new THREE.Group();
  box(slide, [0.046, 0.048, 0.3], mat(BLUED), [0, 0.055, -0.04]);
  tube(slide, 0.014, 0.014, 0.05, mat(DARKSTEEL), [0, 0.05, -0.2]);
  for (let serration = 0; serration < 4; serration += 1) {
    box(slide, [0.052, 0.034, 0.005], mat(DARKSTEEL), [0, 0.055, 0.08 + serration * 0.014]);
  }
  box(slide, [0.012, 0.02, 0.014], mat(DARKSTEEL), [0, 0.082, -0.17]);
  dot(slide, 0x7cff6b, [0, 0.095, -0.17]);
  box(slide, [0.05, 0.014, 0.016], mat(DARKSTEEL), [0, 0.078, 0.08]);
  dot(slide, 0xff5555, [side * 0.012, 0.088, 0.086]);
  storePart(group, 'slide', slide);
  pistolGrip(group, mat(POLYMER));
  addEject(group, side * 0.026, 0.045, 0.04);
  const magazine = new THREE.Group();
  box(magazine, [0.03, 0.13, 0.05], mat(STEEL), [0, -0.1, 0.04]);
  box(magazine, [0.036, 0.014, 0.06], mat(BRONZE), [0, -0.17, 0.042]);
  storePart(group, 'magazine', magazine);
  addFlash(group, -0.24);
  return group;
}

function makeDuals() {
  const group = new THREE.Group();
  const right = miniPistol(false);
  right.position.set(0.06, 0, 0);
  const left = miniPistol(true);
  left.position.set(-0.06, -0.01, -0.02);
  left.rotation.y = 0.12;
  group.add(right, left);
  group.userData.slide = right.userData.slide;
  group.userData.slideHome = right.userData.slideHome.clone();
  group.userData.magazine = left.userData.magazine;
  group.userData.magazineHome = left.userData.magazineHome.clone();
  group.userData.eject = left.userData.eject;
  group.userData.flash = left.userData.flash;
  return group;
}

function makeAK() {
  const group = new THREE.Group();
  const receiver = new THREE.Group();
  box(receiver, [0.05, 0.075, 0.42], mat(BLUED), [0, 0.02, -0.08]);
  box(receiver, [0.054, 0.02, 0.2], mat(DARKSTEEL), [0, 0.07, -0.04]);
  for (const rivetX of [-0.028, 0.028]) {
    for (const rivetZ of [-0.22, -0.08, 0.06]) {
      ball(receiver, 0.006, mat(STEEL), [rivetX, 0.02, rivetZ]);
    }
  }
  const selector = box(receiver, [0.056, 0.012, 0.06], mat(STEEL), [0, 0.045, 0.04]);
  selector.rotation.z = 0.15;
  box(receiver, [0.012, 0.03, 0.03], mat(STEEL), [0.028, 0.045, -0.12]);
  storePart(receiver, 'bolt', (() => {
    const bolt = new THREE.Group();
    box(bolt, [0.058, 0.018, 0.1], mat(STEEL), [0, 0.075, -0.02]);
    box(bolt, [0.06, 0.012, 0.03], mat(DARKSTEEL), [0, 0.075, 0.045]);
    return bolt;
  })());
  group.add(receiver);

  const stock = new THREE.Group();
  box(stock, [0.045, 0.09, 0.3], mat(WOODDARK), [0, -0.005, 0.32]);
  box(stock, [0.05, 0.1, 0.03], mat(BRONZE), [0, -0.005, 0.48]);
  box(stock, [0.048, 0.05, 0.1], mat(WOODDARK), [0, 0.035, 0.17]);
  group.add(stock);

  const handguard = new THREE.Group();
  box(handguard, [0.05, 0.05, 0.2], mat(WOOD), [0, -0.005, -0.36]);
  box(handguard, [0.052, 0.02, 0.2], mat(WOOD), [0, 0.045, -0.36]);
  tube(handguard, 0.014, 0.014, 0.22, mat(BLUED), [0, 0.075, -0.36]);
  group.add(handguard);

  tube(group, 0.013, 0.013, 0.3, mat(DARKSTEEL), [0, 0.05, -0.62]);
  for (let groove = 0; groove < 4; groove += 1) {
    tube(group, 0.0135, 0.0135, 0.28, mat(STEEL), [0.009 * Math.cos(groove * 1.57), 0.05 + 0.006 * Math.sin(groove * 1.57), -0.61]);
  }
  const muzzle = tube(group, 0.02, 0.016, 0.06, mat(BLUED), [0, 0.05, -0.78]);
  muzzle.rotation.y = 0.12;
  box(group, [0.05, 0.02, 0.012], mat(BLUED), [0, 0.062, -0.74]);

  const frontSight = new THREE.Group();
  box(frontSight, [0.014, 0.045, 0.012], mat(BLUED), [0, 0.1, -0.72]);
  box(frontSight, [0.045, 0.01, 0.012], mat(BLUED), [0, 0.115, -0.72]);
  dot(frontSight, 0xff5555, [0, 0.126, -0.716]);
  box(frontSight, [0.014, 0.03, 0.012], mat(BLUED), [0, 0.095, -0.72]);
  group.add(frontSight);

  const rearSight = box(group, [0.036, 0.014, 0.03], mat(DARKSTEEL), [0, 0.09, 0.02]);
  rearSight.rotation.z = 0.05;

  const magazine = new THREE.Group();
  const seg1 = box(magazine, [0.042, 0.09, 0.075], mat(BRONZE), [0, -0.08, -0.1]);
  seg1.rotation.x = 0.12;
  const seg2 = box(magazine, [0.042, 0.09, 0.07], mat(BRONZE), [0, -0.155, -0.125]);
  seg2.rotation.x = 0.34;
  const seg3 = box(magazine, [0.042, 0.07, 0.062], mat(BRONZE), [0, -0.215, -0.165]);
  seg3.rotation.x = 0.58;
  for (let rib = 0; rib < 4; rib += 1) {
    const ribMesh = box(magazine, [0.046, 0.012, 0.01], mat(DARKSTEEL), [0, -0.05 - rib * 0.045, -0.095 - rib * 0.022]);
    ribMesh.rotation.x = 0.2 + rib * 0.12;
  }
  box(magazine, [0.048, 0.014, 0.07], mat(STEEL), [0, -0.25, -0.185]).rotation.x = 0.6;
  storePart(group, 'magazine', magazine);

  const grip = box(group, [0.042, 0.13, 0.06], mat(WOOD), [0, -0.1, 0.1]);
  grip.rotation.x = 0.3;
  addEject(group, 0.032, 0.05, -0.02);
  addFlash(group, -0.84);
  return group;
}

function makeShotgun() {
  const group = new THREE.Group();
  const receiver = new THREE.Group();
  box(receiver, [0.05, 0.08, 0.3], mat(BLUED), [0, 0.015, -0.02]);
  box(receiver, [0.054, 0.024, 0.1], mat(DARKSTEEL), [0, 0.06, 0.02]);
  box(receiver, [0.03, 0.024, 0.14], mat(STEEL), [0.032, 0.03, -0.02]);
  group.add(receiver);

  tube(group, 0.024, 0.024, 0.62, mat(DARKSTEEL), [0, 0.055, -0.45]);
  tube(group, 0.017, 0.017, 0.5, mat(STEEL), [0, -0.005, -0.42]);
  tube(group, 0.02, 0.02, 0.05, mat(BLUED), [0, 0.055, -0.77]);
  tube(group, 0.009, 0.009, 0.03, glow(0x090909), [0, 0.055, -0.78]);
  box(group, [0.014, 0.028, 0.014], mat(BLUED), [0, 0.09, -0.74]);
  dot(group, 0x7cff6b, [0, 0.107, -0.74]);

  const stock = new THREE.Group();
  box(stock, [0.045, 0.085, 0.3], mat(WOOD), [0, -0.01, 0.26]);
  box(stock, [0.05, 0.095, 0.025], mat(DARKSTEEL), [0, -0.01, 0.42]);
  box(stock, [0.048, 0.04, 0.14], mat(WOOD), [0, 0.03, 0.13]);
  for (const line of [-0.01, 0.01]) {
    box(stock, [0.052, 0.006, 0.22], mat(WOODDARK), [0, -0.01 + line, 0.26]);
  }
  group.add(stock);

  const pump = new THREE.Group();
  const pumpBody = tube(pump, 0.034, 0.034, 0.2, mat(WOODDARK), [0, -0.005, -0.34], 'y');
  pumpBody.rotation.z = Math.PI / 2;
  for (let ridge = 0; ridge < 6; ridge += 1) {
    const ridgeMesh = tube(pump, 0.036, 0.036, 0.014, mat(WOOD), [0, -0.005, -0.42 + ridge * 0.032], 'y');
    ridgeMesh.rotation.z = Math.PI / 2;
  }
  box(pump, [0.06, 0.02, 0.04], mat(WOODDARK), [0, -0.02, -0.26]);
  storePart(group, 'slide', pump);

  const carrier = new THREE.Group();
  box(carrier, [0.014, 0.02, 0.2], mat(DARKSTEEL), [0.033, 0.02, -0.02]);
  for (let shellIndex = 0; shellIndex < 4; shellIndex += 1) {
    const shell = tube(carrier, 0.011, 0.011, 0.05, mat(RED), [0.035, 0.02, 0.05 - shellIndex * 0.056], 'z');
    shell.rotation.x = Math.PI / 2;
    tube(carrier, 0.0115, 0.0115, 0.014, mat(BRONZE), [0.035, 0.02, 0.076 - shellIndex * 0.056]);
  }
  group.add(carrier);

  pistolGrip(group, mat(WOOD), 0, 0.09);
  addEject(group, 0.032, 0.06, 0.0);
  addFlash(group, -0.8);
  return group;
}

function makeSniper() {
  const group = new THREE.Group();
  const receiver = new THREE.Group();
  box(receiver, [0.045, 0.07, 0.4], mat(POLYMER), [0, 0.015, -0.04]);
  box(receiver, [0.05, 0.018, 0.28], mat(DARKSTEEL), [0, 0.062, -0.04]);
  for (const railIndex of [-4, -2, 0, 2, 4]) {
    box(receiver, [0.014, 0.01, 0.024], mat(DARKSTEEL), [0, 0.075, railIndex * 0.03]);
  }
  box(receiver, [0.014, 0.05, 0.1], mat(POLYMER), [0, 0.05, 0.1]);
  storePart(receiver, 'bolt', (() => {
    const bolt = new THREE.Group();
    ball(bolt, 0.016, mat(STEEL), [0.042, 0.03, 0.06]);
    tube(bolt, 0.008, 0.008, 0.07, mat(STEEL), [0.03, 0.03, 0.02], 'x');
    return bolt;
  })());
  group.add(receiver);

  tube(group, 0.017, 0.019, 0.72, mat(DARKSTEEL), [0, 0.045, -0.58]);
  for (let flute = 0; flute < 4; flute += 1) {
    const angle = flute * 1.57;
    tube(group, 0.018, 0.018, 0.6, mat(BLUED),
      [0.008 * Math.cos(angle), 0.045 + 0.008 * Math.sin(angle), -0.57]);
  }
  tube(group, 0.022, 0.017, 0.07, mat(BLUED), [0, 0.045, -0.94]);
  tube(group, 0.008, 0.008, 0.03, glow(0x090909), [0, 0.045, -0.955]);
  box(group, [0.012, 0.024, 0.01], mat(BLUED), [0, 0.078, -0.9]);
  dot(group, 0x7cff6b, [0, 0.093, -0.9]);

  const scope = new THREE.Group();
  tube(scope, 0.032, 0.032, 0.26, mat(DARKSTEEL), [0, 0.13, -0.1], 'y');
  tube(scope, 0.045, 0.034, 0.08, mat(BLUED), [0, 0.13, -0.26], 'y');
  tube(scope, 0.034, 0.042, 0.05, mat(BLUED), [0, 0.13, 0.06], 'y');
  tube(scope, 0.038, 0.038, 0.006, mat(LENS), [0, 0.13, 0.088], 'y');
  tube(scope, 0.04, 0.04, 0.005, mat(LENS), [0, 0.13, -0.298], 'y');
  tube(scope, 0.018, 0.018, 0.09, mat(DARKSTEEL), [0, 0.105, -0.08], 'y');
  tube(scope, 0.018, 0.018, 0.09, mat(DARKSTEEL), [0, 0.105, -0.2], 'y');
  tube(scope, 0.02, 0.02, 0.03, mat(STEEL), [0.034, 0.13, -0.02], 'x');
  tube(scope, 0.016, 0.016, 0.024, mat(STEEL), [0, 0.164, -0.05], 'y');
  tube(scope, 0.016, 0.016, 0.024, mat(STEEL), [0, 0.164, -0.13], 'y');
  tube(scope, 0.016, 0.016, 0.024, mat(STEEL), [0.032, 0.155, -0.09], 'x');
  group.add(scope);

  const stock = new THREE.Group();
  box(stock, [0.042, 0.08, 0.34], mat(POLYMER), [0, -0.01, 0.3]);
  box(stock, [0.048, 0.09, 0.025], mat(DARKSTEEL), [0, -0.01, 0.48]);
  box(stock, [0.03, 0.05, 0.12], mat(POLYMER), [0, 0.045, 0.2]);
  box(stock, [0.036, 0.026, 0.1], mat(DARKSTEEL), [0, 0.062, 0.2]);
  for (const cheek of [-0.02, 0, 0.02]) {
    box(stock, [0.04, 0.006, 0.09], mat(POLYMER), [0, 0.072 + cheek, 0.2]);
  }
  group.add(stock);

  const bipod = new THREE.Group();
  const legL = box(bipod, [0.012, 0.14, 0.012], mat(DARKSTEEL), [-0.03, -0.03, -0.85]);
  legL.rotation.z = 1.35;
  const legR = box(bipod, [0.012, 0.14, 0.012], mat(DARKSTEEL), [0.03, -0.03, -0.85]);
  legR.rotation.z = -1.35;
  box(bipod, [0.02, 0.02, 0.03], mat(STEEL), [0, 0.005, -0.85]);
  group.add(bipod);

  const magazine = new THREE.Group();
  box(magazine, [0.035, 0.11, 0.07], mat(DARKSTEEL), [0, -0.07, -0.05]);
  box(magazine, [0.04, 0.012, 0.075], mat(STEEL), [0, -0.13, -0.05]);
  for (const hole of [0.0, -0.03, -0.06]) {
    box(magazine, [0.037, 0.01, 0.02], glow(0x1a1a1a), [0, hole - 0.02, -0.05]);
  }
  storePart(group, 'magazine', magazine);

  const grip = box(group, [0.038, 0.12, 0.055], mat(POLYMER), [0, -0.09, 0.09]);
  grip.rotation.x = 0.28;
  addEject(group, 0.03, 0.055, 0.02);
  addFlash(group, -1.0);
  return group;
}

function makeMinigun() {
  const group = new THREE.Group();
  const body = new THREE.Group();
  box(body, [0.14, 0.17, 0.5], mat(POLYMER), [0, 0.01, -0.05]);
  box(body, [0.15, 0.03, 0.3], mat(BLUED), [0, 0.11, -0.05]);
  box(body, [0.16, 0.02, 0.22], mat(BLUED), [0, -0.09, -0.05]);
  for (const vent of [-0.14, -0.06, 0.02, 0.1]) {
    box(body, [0.16, 0.014, 0.024], glow(0xff7733), [0, 0.055, vent]);
    box(body, [0.16, 0.014, 0.024], glow(0xff7733), [0, -0.06, vent]);
  }
  group.add(body);

  const barrels = new THREE.Group();
  tube(barrels, 0.035, 0.04, 0.1, mat(STEEL), [0, 0.01, -0.32], 'y');
  for (let barrel = 0; barrel < 6; barrel += 1) {
    const angle = (barrel / 6) * Math.PI * 2;
    tube(barrels, 0.017, 0.017, 0.5, mat(DARKSTEEL),
      [0.045 * Math.cos(angle), 0.01 + 0.045 * Math.sin(angle), -0.58], 'y');
    tube(barrels, 0.019, 0.019, 0.03, mat(BRONZE),
      [0.045 * Math.cos(angle), 0.01 + 0.045 * Math.sin(angle), -0.82], 'y');
  }
  for (const discZ of [-0.42, -0.56, -0.7]) {
    const disc = tube(barrels, 0.075, 0.075, 0.02, mat(STEEL), [0, 0.01, discZ], 'y');
    for (let hole = 0; hole < 6; hole += 1) {
      const angle = (hole / 6) * Math.PI * 2;
      tube(barrels, 0.019, 0.019, 0.024, glow(0x0a0a0a),
        [0.045 * Math.cos(angle), 0.01 + 0.045 * Math.sin(angle), discZ], 'y');
    }
    disc.rotation.z = Math.PI / 2;
  }
  const muzzleRing = tube(barrels, 0.085, 0.085, 0.025, mat(BRONZE), [0, 0.01, -0.84], 'y');
  muzzleRing.rotation.z = Math.PI / 2;
  group.add(barrels);
  group.userData.barrels = barrels;

  for (let bullet = 0; bullet < 6; bullet += 1) {
    const tip = tube(group, 0.008, 0.008, 0.03, mat(BRONZE), [0.085, -0.02 - bullet * 0.038, -0.14 + (bullet % 2) * 0.01], 'z');
    const casing = tube(group, 0.011, 0.011, 0.05, mat(BRONZE), [0.085, -0.002 - bullet * 0.038, -0.11 + (bullet % 2) * 0.01], 'z');
    tip.visible = true;
    casing.visible = true;
  }
  box(group, [0.016, 0.2, 0.02], mat(STEEL), [0.1, -0.13, -0.11]);

  const handleTop = box(group, [0.05, 0.02, 0.16], mat(BLUED), [0, 0.14, 0.08]);
  handleTop.rotation.x = -0.15;
  const handleBack = box(group, [0.05, 0.02, 0.16], mat(BLUED), [0, 0.08, 0.24]);
  handleBack.rotation.x = 0.5;
  const grip = box(group, [0.05, 0.14, 0.06], mat(POLYMER), [0, -0.13, 0.12]);
  grip.rotation.x = 0.3;
  box(group, [0.06, 0.03, 0.14], mat(STEEL), [0, -0.04, 0.2]);
  box(group, [0.05, 0.05, 0.05], mat(STEEL), [0, -0.05, -0.3]);
  addEject(group, 0.09, 0.04, -0.02);
  addFlash(group, -0.88);
  return group;
}

function makeWraps() {
  const group = new THREE.Group();
  const hand = box(group, [0.22, 0.24, 0.36], mat(GLOWSKIN), [0, 0, -0.02]);
  hand.rotation.x = -0.1;
  for (const band of [-0.1, -0.02, 0.06]) {
    box(group, [0.245, 0.045, 0.385], mat(RED), [0, band, -0.015]);
  }
  box(group, [0.2, 0.06, 0.1], mat(GLOWSKIN), [0, 0.12, 0.1]).rotation.x = 0.3;
  for (const finger of [-0.06, 0, 0.06]) {
    box(group, [0.05, 0.05, 0.14], mat(GLOWSKIN), [finger, 0.14, 0.06]).rotation.x = 0.5;
  }
  box(group, [0.19, 0.1, 0.28], mat(RED), [0, -0.14, 0.08]);
  return group;
}

function makeBat() {
  const group = new THREE.Group();
  tube(group, 0.028, 0.032, 0.34, mat(WOODDARK), [0, -0.14, 0.14], 'z');
  for (const wrap of [0.02, 0.09, 0.16, 0.23]) {
    tube(group, 0.036, 0.036, 0.028, mat(POLYMER), [0, -0.14 + wrap * 0.4, 0.22 - wrap * 0.36], 'z');
  }
  tube(group, 0.032, 0.05, 0.1, mat(WOOD), [0, 0.02, -0.02], 'z');
  tube(group, 0.05, 0.075, 0.42, mat(WOOD), [0, 0.18, -0.28], 'z');
  tube(group, 0.075, 0.08, 0.18, mat(WOOD), [0, 0.4, -0.56], 'z');
  tube(group, 0.08, 0.06, 0.05, mat(WOOD), [0, 0.5, -0.67], 'z');
  tube(group, 0.062, 0.062, 0.014, mat(BRONZE), [0, 0.53, -0.7], 'z');
  box(group, [0.016, 0.05, 0.016], mat(BRONZE), [0, 0.51, -0.7]);
  return group;
}

function makePipe() {
  const group = new THREE.Group();
  tube(group, 0.03, 0.03, 0.5, mat(STEEL), [0, -0.1, 0.16], 'z');
  tube(group, 0.034, 0.034, 0.06, mat(STEEL), [0, -0.02, -0.06], 'z');
  const elbow = tube(group, 0.034, 0.034, 0.09, mat(STEEL), [0, 0.04, -0.11], 'x');
  elbow.rotation.z = 0.35;
  tube(group, 0.034, 0.034, 0.24, mat(STEEL), [0, 0.14, -0.18], 'z');
  tube(group, 0.042, 0.042, 0.045, mat(BLUED), [0, 0.23, -0.28], 'z');
  tube(group, 0.038, 0.038, 0.045, mat(STEEL), [0, -0.28, 0.3], 'z');
  const valve = tube(group, 0.03, 0.03, 0.05, mat(RED), [0.04, 0.0, -0.06], 'x');
  valve.rotation.z = 1.1;
  ball(group, 0.026, mat(RED), [0.07, 0.03, -0.06]);
  for (const thread of [-0.19, -0.16]) {
    tube(group, 0.032, 0.032, 0.016, mat(BLUED), [0, 0.14, -0.2 + thread * 0.4], 'z');
  }
  tube(group, 0.036, 0.036, 0.02, mat(BLUED), [0, -0.3, 0.31], 'z');
  return group;
}

function makeChair() {
  const group = new THREE.Group();
  box(group, [0.4, 0.035, 0.36], mat(STEEL), [0, 0.02, 0]);
  for (const line of [-0.1, 0, 0.1]) {
    box(group, [0.42, 0.01, 0.03], mat(BLUED), [0, 0.045, line]);
  }
  box(group, [0.4, 0.3, 0.03], mat(STEEL), [0, 0.19, -0.18]);
  box(group, [0.36, 0.02, 0.035], mat(BLUED), [0, 0.28, -0.18]);
  for (const x of [-0.17, 0.17]) {
    for (const z of [-0.15, 0.15]) {
      const leg = box(group, [0.03, 0.34, 0.03], mat(BLUED), [x, -0.15, z]);
      leg.rotation.x = z > 0 ? 0.08 : -0.08;
    }
  }
  const cross1 = box(group, [0.37, 0.02, 0.02], mat(STEEL), [0, -0.3, 0]);
  cross1.rotation.z = 0.18;
  const cross2 = box(group, [0.37, 0.02, 0.02], mat(STEEL), [0, -0.3, 0]);
  cross2.rotation.z = -0.18;
  for (const z of [-0.15, 0.15]) {
    box(group, [0.34, 0.02, 0.02], mat(STEEL), [0, -0.3, z]);
  }
  box(group, [0.02, 0.02, 0.4], mat(STEEL), [-0.17, -0.3, 0]);
  box(group, [0.02, 0.02, 0.4], mat(STEEL), [0.17, -0.3, 0]);
  for (const x of [-0.15, 0, 0.15]) {
    ball(group, 0.02, mat(RED), [x, 0.36, -0.19]);
  }
  return group;
}

function makeExtinguisher() {
  const group = new THREE.Group();
  tube(group, 0.115, 0.13, 0.5, mat(RED), [0, 0.02, -0.02], 'y');
  tube(group, 0.13, 0.115, 0.06, mat(RED), [0, -0.23, -0.02], 'y');
  tube(group, 0.06, 0.11, 0.05, mat(RED), [0, 0.29, -0.02], 'y');
  box(group, [0.02, 0.02, 0.02], mat(BRONZE), [0, 0.02, -0.02]);
  const gauge = tube(group, 0.035, 0.035, 0.02, mat(BRONZE), [0.06, 0.33, -0.02], 'x');
  gauge.rotation.z = Math.PI / 2;
  const needle = box(group, [0.012, 0.024, 0.006], glow(0x7cff6b), [0.078, 0.33, -0.02]);
  needle.rotation.z = 0.6;
  tube(group, 0.012, 0.012, 0.07, mat(STEEL), [0.04, 0.3, -0.02], 'x');
  box(group, [0.11, 0.016, 0.05], mat(STEEL), [0, 0.36, -0.02]);
  box(group, [0.05, 0.02, 0.06], mat(BLUED), [0, 0.37, 0.045]);
  const pin = tube(group, 0.007, 0.007, 0.08, mat(BRONZE), [0.03, 0.4, 0.02], 'x');
  pin.rotation.z = Math.PI / 2;
  ball(group, 0.016, mat(RED), [0.08, 0.4, 0.02]);
  const hose = tube(group, 0.011, 0.011, 0.28, mat(POLYMER), [0.06, 0.22, 0.06], 'z');
  hose.rotation.x = -0.7;
  hose.rotation.y = 0.4;
  tube(group, 0.013, 0.013, 0.07, mat(POLYMER), [0.09, 0.16, -0.12], 'z');
  tube(group, 0.024, 0.016, 0.05, mat(POLYMER), [0.09, 0.15, -0.16], 'z');
  for (const stripe of [-0.1, 0.02, 0.14]) {
    tube(group, 0.132, 0.132, 0.05, glow(0xf5f0e6), [0, stripe, -0.02], 'y');
  }
  return group;
}

function makeHammer() {
  const group = new THREE.Group();
  tube(group, 0.026, 0.032, 0.56, mat(WOODDARK), [0, -0.06, 0.14], 'z');
  tube(group, 0.033, 0.033, 0.05, mat(BRONZE), [0, -0.28, 0.3], 'z');
  tube(group, 0.033, 0.033, 0.05, mat(BRONZE), [0, 0.16, 0.0], 'z');
  for (const wrap of [0.04, 0.12, 0.2]) {
    tube(group, 0.034, 0.034, 0.024, mat(POLYMER), [0, -0.24 + wrap * 0.5, 0.26 - wrap * 0.32], 'z');
  }
  const head = box(group, [0.1, 0.12, 0.24], mat(BRONZE), [0, 0.22, -0.05]);
  box(head, [0.104, 0.03, 0.244], mat(BLUED), [0, 0, 0]);
  box(head, [0.13, 0.13, 0.05], mat(BLUED), [0, 0, -0.11]);
  ball(head, 0.055, mat(BRONZE), [0, 0, 0.11]);
  box(head, [0.12, 0.012, 0.02], glow(0xfff2b0), [0, 0.035, -0.02]);
  box(head, [0.12, 0.012, 0.02], glow(0xfff2b0), [0, -0.035, -0.02]);
  dot(head, 0xfff2b0, [0, 0, 0.12]);
  dot(head, 0xff5555, [0, 0.0, -0.14]);
  return group;
}

export const WEAPONS = [
  { id: 'pistol', name: '🔫 Pistola', type: 'gun', category: 'pistols', damage: 15, mag: 12, fireRate: 260, range: 60, auto: false, price: 0, createMesh: makePistol },
  { id: 'revolver', name: '💥 Revólver Pesado', type: 'gun', category: 'pistols', damage: 42, mag: 6, fireRate: 650, range: 70, auto: false, price: 650, createMesh: makeRevolver },
  { id: 'duals', name: '🔱 Pistolas Duales', type: 'gun', category: 'pistols', damage: 11, mag: 24, fireRate: 150, range: 55, auto: true, price: 1400, createMesh: makeDuals },
  { id: 'ak27', name: '🔥 AK-27', type: 'gun', category: 'rifles', damage: 9, mag: 30, fireRate: 110, range: 80, auto: true, price: 0, createMesh: makeAK },
  { id: 'shotgun', name: '💥 Escopeta de Corredera', type: 'gun', category: 'rifles', damage: 11, pellets: 6, spread: 0.09, mag: 6, fireRate: 950, range: 28, auto: false, price: 2500, createMesh: makeShotgun },
  { id: 'sniper', name: '🎯 Rifle Francotirador', type: 'gun', category: 'rifles', damage: 95, mag: 5, fireRate: 1500, range: 130, auto: false, price: 6000, createMesh: makeSniper },
  { id: 'mg', name: '⚙️ Ametralladora Pesada', type: 'gun', category: 'rifles', damage: 12, mag: 100, fireRate: 85, range: 80, auto: true, requiredKills: 2000, price: 100000, createMesh: makeMinigun },
  { id: 'fists', name: 'Puños / Muñequeras', type: 'melee', category: 'melee', damage: 8, reach: 1.7, cooldown: 440, price: 0, createMesh: makeWraps },
  { id: 'bat', name: 'Bate de Béisbol', type: 'melee', category: 'melee', damage: 19, reach: 2.5, cooldown: 720, price: 140, createMesh: makeBat },
  { id: 'pipe', name: 'Tubería de Acero', type: 'melee', category: 'melee', damage: 21, reach: 2.3, cooldown: 780, price: 260, createMesh: makePipe },
  { id: 'chair', name: 'Silla Metálica Plegable', type: 'melee', category: 'melee', damage: 23, reach: 2.35, cooldown: 900, price: 450, createMesh: makeChair },
  { id: 'extinguisher', name: 'Extintor', type: 'melee', category: 'melee', damage: 25, reach: 2.15, cooldown: 950, price: 750, createMesh: makeExtinguisher },
  { id: 'hammer', name: 'Martillo de Campeón', type: 'melee', category: 'melee', damage: 30, reach: 2.2, cooldown: 1050, price: 15000, createMesh: makeHammer },
];

export const WEAPON_BY_ID = Object.fromEntries(WEAPONS.map((weapon) => [weapon.id, weapon]));
