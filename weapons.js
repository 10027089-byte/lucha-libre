import * as THREE from 'three';

const material = (color, metalness = 0.15, roughness = 0.65) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness });

function makeTool({ handleColor, headColor, kind = 'bat' }) {
  const group = new THREE.Group();
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.07, 0.72, 10),
    material(handleColor),
  );
  handle.rotation.x = Math.PI / 2;
  handle.position.z = 0.24;
  group.add(handle);

  if (kind === 'chair') {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.42), material(headColor, 0.78, 0.3));
    seat.position.z = -0.15;
    group.add(seat);
    for (const x of [-0.19, 0.19]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.54, 0.045), material(headColor, 0.78, 0.3));
      leg.position.set(x, -0.08, -0.08);
      group.add(leg);
    }
    return group;
  }

  if (kind === 'extinguisher') {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.54, 12), material(headColor));
    body.position.z = -0.12;
    group.add(body);
    const nozzle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.045), material(0x333333));
    nozzle.position.set(0, 0.15, -0.3);
    group.add(nozzle);
    return group;
  }

  const headGeometry = kind === 'pipe'
    ? new THREE.CylinderGeometry(0.08, 0.08, 0.58, 12)
    : new THREE.CylinderGeometry(0.07, 0.22, 0.68, 12);
  const head = new THREE.Mesh(headGeometry, material(headColor, 0.72, 0.28));
  head.rotation.x = Math.PI / 2;
  head.position.z = -0.34;
  group.add(head);
  return group;
}

function makeTable() {
  const group = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.62), material(0x9b6036));
  top.position.z = -0.16;
  group.add(top);
  for (const x of [-0.36, 0.36]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.58, 0.06), material(0x777777, 0.7, 0.35));
    leg.position.set(x, -0.28, -0.16);
    group.add(leg);
  }
  return group;
}

function makeGloves() {
  const group = new THREE.Group();
  const glove = new THREE.Mesh(
    new THREE.SphereGeometry(0.23, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x7d46ff, emissive: 0x341478, emissiveIntensity: 0.55 }),
  );
  glove.scale.set(0.9, 0.82, 1.2);
  group.add(glove);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.24, 12), material(0x52e7ff, 0.5, 0.32));
  cuff.rotation.x = Math.PI / 2;
  cuff.position.z = 0.26;
  group.add(cuff);
  return group;
}

function makeGun(kind) {
  const group = new THREE.Group();
  const dark = (color) => material(color, 0.55, 0.35);
  if (kind === 'pistol') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.34), dark(0x2e3338));
    body.position.z = -0.1;
    group.add(body);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.2, 0.1), dark(0x1d2126));
    grip.position.set(0, -0.14, 0.04);
    grip.rotation.x = 0.25;
    group.add(grip);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.16, 10), dark(0x42484f));
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = -0.32;
    group.add(barrel);
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.62), dark(0x3a3f45));
    body.position.z = -0.18;
    group.add(body);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.34, 10), dark(0x2b2f34));
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = -0.62;
    group.add(barrel);
    const magazine = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.24, 0.12), dark(0x8a5a2b));
    magazine.position.set(0, -0.16, -0.18);
    magazine.rotation.x = 0.4;
    group.add(magazine);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.12, 0.26), dark(0x8a5a2b));
    stock.position.set(0, -0.02, 0.22);
    group.add(stock);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.09), dark(0x8a5a2b));
    grip.position.set(0, -0.12, 0.06);
    grip.rotation.x = 0.3;
    group.add(grip);
  }
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.95 }),
  );
  flash.position.z = kind === 'pistol' ? -0.44 : -0.8;
  flash.scale.set(1, 1, 1.8);
  flash.visible = false;
  group.add(flash);
  group.userData.flash = flash;
  return group;
}

function makeWraps() {
  const group = new THREE.Group();
  const wrap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.25, 0.4), material(0xf0d2b3));
  group.add(wrap);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.07, 0.42), material(0x3c73c9));
  band.position.y = -0.04;
  group.add(band);
  return group;
}

export const WEAPONS = [
  { id: 'fists', name: 'Puños / Muñequeras', type: 'melee', damage: 8, reach: 1.7, cooldown: 440, price: 0, createMesh: makeWraps },
  { id: 'pistol', name: '🔫 Pistola', type: 'gun', damage: 15, mag: 12, fireRate: 260, range: 60, auto: false, price: 0, createMesh: () => makeGun('pistol') },
  { id: 'ak27', name: '🔥 AK-27', type: 'gun', damage: 9, mag: 30, fireRate: 110, range: 80, auto: true, price: 0, createMesh: () => makeGun('ak27') },
  { id: 'chair', name: 'Silla Metálica Plegable', type: 'melee', damage: 23, reach: 2.35, cooldown: 900, price: 180, createMesh: () => makeTool({ handleColor: 0x999999, headColor: 0xadb5bd, kind: 'chair' }) },
  { id: 'bat', name: 'Bate de Béisbol', type: 'melee', damage: 19, reach: 2.5, cooldown: 720, price: 140, createMesh: () => makeTool({ handleColor: 0x70401f, headColor: 0xb47c40 }) },
  { id: 'pipe', name: 'Tubería de Acero', type: 'melee', damage: 21, reach: 2.3, cooldown: 780, price: 160, createMesh: () => makeTool({ handleColor: 0x888d91, headColor: 0xc3c8cc, kind: 'pipe' }) },
  { id: 'table', name: 'Mesa Rompible', type: 'melee', damage: 30, reach: 2.7, cooldown: 1200, price: 280, createMesh: makeTable },
  { id: 'extinguisher', name: 'Extintor', type: 'melee', damage: 25, reach: 2.15, cooldown: 950, price: 220, createMesh: () => makeTool({ handleColor: 0x333333, headColor: 0xe84135, kind: 'extinguisher' }) },
  { id: 'hammer', name: 'Martillo de Campeón', type: 'melee', damage: 28, reach: 2.2, cooldown: 1050, price: 320, createMesh: () => makeTool({ handleColor: 0x713a20, headColor: 0xffc247 }) },
  { id: 'cosmic', name: 'Guantes Cósmicos', type: 'melee', damage: 16, reach: 1.9, cooldown: 520, price: 360, createMesh: makeGloves },
];

export const WEAPON_BY_ID = Object.fromEntries(WEAPONS.map((weapon) => [weapon.id, weapon]));