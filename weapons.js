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

function makeGun(kind) {
  const group = new THREE.Group();
  const dark = (color) => material(color, 0.55, 0.35);
  const wood = (color = 0x8a5a2b) => material(color, 0.2, 0.7);
  const addBox = (size, partMaterial, position) => {
    const part = new THREE.Mesh(new THREE.BoxGeometry(...size), partMaterial);
    part.position.set(...position);
    group.add(part);
    return part;
  };
  const addBarrel = (length, radius, partMaterial, z) => {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 10), partMaterial);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = z;
    group.add(barrel);
    return barrel;
  };

  if (kind === 'pistol') {
    addBox([0.09, 0.16, 0.34], dark(0x2e3338), [0, 0, -0.1]);
    const grip = addBox([0.08, 0.2, 0.1], dark(0x1d2126), [0, -0.14, 0.04]);
    grip.rotation.x = 0.25;
    addBarrel(0.16, 0.028, dark(0x42484f), -0.32);
  } else if (kind === 'revolver') {
    addBox([0.09, 0.15, 0.3], dark(0x3d434b), [0, 0, -0.08]);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.11, 12), dark(0x23272c));
    drum.rotation.x = Math.PI / 2;
    drum.position.z = -0.1;
    group.add(drum);
    addBarrel(0.3, 0.032, dark(0x50575f), -0.32);
    const grip = addBox([0.08, 0.2, 0.1], wood(0x6b3f22), [0, -0.14, 0.06]);
    grip.rotation.x = 0.3;
  } else if (kind === 'duals') {
    for (const side of [-0.06, 0.06]) {
      addBox([0.07, 0.13, 0.28], dark(0x2e3338), [side, 0, -0.08]);
      const grip = addBox([0.06, 0.17, 0.08], dark(0x1d2126), [side, -0.12, 0.04]);
      grip.rotation.x = 0.25;
      addBarrel(0.14, 0.022, dark(0x42484f), -0.28).position.x = side;
    }
  } else if (kind === 'shotgun') {
    addBox([0.09, 0.14, 0.34], dark(0x35393f), [0, 0, -0.05]);
    addBarrel(0.5, 0.035, dark(0x2b2f34), -0.45);
    const pump = addBarrel(0.18, 0.032, wood(), -0.38);
    pump.position.y = -0.05;
    const stock = addBox([0.07, 0.12, 0.24], wood(), [0, -0.03, 0.22]);
    stock.rotation.x = 0.12;
  } else if (kind === 'sniper') {
    addBox([0.08, 0.13, 0.4], dark(0x31443a), [0, 0, -0.05]);
    addBarrel(0.72, 0.026, dark(0x23282d), -0.58);
    const scope = addBarrel(0.2, 0.045, dark(0x181b1f), -0.12);
    scope.position.y = 0.1;
    addBox([0.06, 0.11, 0.26], wood(0x4a5d43), [0, -0.02, 0.24]);
  } else if (kind === 'mg') {
    addBox([0.12, 0.17, 0.6], dark(0x272c33), [0, 0, -0.18]);
    addBarrel(0.42, 0.042, dark(0x1b1f24), -0.62);
    addBox([0.15, 0.13, 0.2], dark(0x3c4148), [0, -0.16, -0.08]);
    addBox([0.06, 0.15, 0.09], dark(0x1d2126), [0, -0.13, 0.1]);
    addBox([0.07, 0.12, 0.22], dark(0x3c4148), [0, -0.01, 0.26]);
  } else {
    addBox([0.09, 0.13, 0.62], dark(0x3a3f45), [0, 0, -0.18]);
    addBarrel(0.34, 0.026, dark(0x2b2f34), -0.62);
    const magazine = addBox([0.07, 0.24, 0.12], dark(0x8a5a2b), [0, -0.16, -0.18]);
    magazine.rotation.x = 0.4;
    addBox([0.07, 0.12, 0.26], wood(), [0, -0.02, 0.22]);
    const grip = addBox([0.07, 0.16, 0.09], wood(), [0, -0.12, 0.06]);
    grip.rotation.x = 0.3;
  }

  const flashZ = { pistol: -0.44, revolver: -0.5, duals: -0.4, shotgun: -0.75, sniper: -1, mg: -0.88, ak27: -0.8 }[kind] ?? -0.5;
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.95 }),
  );
  flash.position.z = flashZ;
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
  { id: 'pistol', name: '🔫 Pistola', type: 'gun', category: 'pistols', damage: 15, mag: 12, fireRate: 260, range: 60, auto: false, price: 0, createMesh: () => makeGun('pistol') },
  { id: 'revolver', name: '💥 Revólver Pesado', type: 'gun', category: 'pistols', damage: 42, mag: 6, fireRate: 650, range: 70, auto: false, price: 650, createMesh: () => makeGun('revolver') },
  { id: 'duals', name: '🔱 Pistolas Duales', type: 'gun', category: 'pistols', damage: 11, mag: 24, fireRate: 150, range: 55, auto: true, price: 1400, createMesh: () => makeGun('duals') },
  { id: 'ak27', name: '🔥 AK-27', type: 'gun', category: 'rifles', damage: 9, mag: 30, fireRate: 110, range: 80, auto: true, price: 0, createMesh: () => makeGun('ak27') },
  { id: 'shotgun', name: '🔸 Escopeta de Corredera', type: 'gun', category: 'rifles', damage: 9, pellets: 6, spread: 0.09, mag: 6, fireRate: 950, range: 28, auto: false, price: 2500, createMesh: () => makeGun('shotgun') },
  { id: 'sniper', name: '🎯 Rifle Francotirador', type: 'gun', category: 'rifles', damage: 95, mag: 5, fireRate: 1500, range: 130, auto: false, price: 6000, createMesh: () => makeGun('sniper') },
  { id: 'mg', name: '⚙️ Ametralladora Pesada', type: 'gun', category: 'rifles', damage: 12, mag: 100, fireRate: 85, range: 80, auto: true, requiredKills: 2000, price: 100000, createMesh: () => makeGun('mg') },
  { id: 'fists', name: 'Puños / Muñequeras', type: 'melee', category: 'melee', damage: 8, reach: 1.7, cooldown: 440, price: 0, createMesh: makeWraps },
  { id: 'bat', name: 'Bate de Béisbol', type: 'melee', category: 'melee', damage: 19, reach: 2.5, cooldown: 720, price: 140, createMesh: () => makeTool({ handleColor: 0x70401f, headColor: 0xb47c40 }) },
  { id: 'pipe', name: 'Tubería de Acero', type: 'melee', category: 'melee', damage: 21, reach: 2.3, cooldown: 780, price: 260, createMesh: () => makeTool({ handleColor: 0x888d91, headColor: 0xc3c8cc, kind: 'pipe' }) },
  { id: 'chair', name: 'Silla Metálica Plegable', type: 'melee', category: 'melee', damage: 23, reach: 2.35, cooldown: 900, price: 450, createMesh: () => makeTool({ handleColor: 0x999999, headColor: 0xadb5bd, kind: 'chair' }) },
  { id: 'extinguisher', name: 'Extintor', type: 'melee', category: 'melee', damage: 25, reach: 2.15, cooldown: 950, price: 750, createMesh: () => makeTool({ handleColor: 0x333333, headColor: 0xe84135, kind: 'extinguisher' }) },
  { id: 'hammer', name: 'Martillo de Campeón', type: 'melee', category: 'melee', damage: 30, reach: 2.2, cooldown: 1050, price: 15000, createMesh: () => makeTool({ handleColor: 0x713a20, headColor: 0xffc247 }) },
];

export const WEAPON_BY_ID = Object.fromEntries(WEAPONS.map((weapon) => [weapon.id, weapon]));
