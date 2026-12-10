import * as THREE from 'three';

function beltMesh(color, emblemColor) {
  const group = new THREE.Group();
  const strap = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.13, 0.08),
    new THREE.MeshStandardMaterial({ color, metalness: 0.25, roughness: 0.5 }),
  );
  group.add(strap);
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.2, 0.045),
    new THREE.MeshStandardMaterial({ color: emblemColor, metalness: 0.72, roughness: 0.25 }),
  );
  group.add(plate);
  return group;
}

function bandageMesh() {
  const group = new THREE.Group();
  const roll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.16, 14),
    new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.6 }),
  );
  roll.rotation.z = Math.PI / 2;
  group.add(roll);
  const strap = new THREE.Mesh(
    new THREE.TorusGeometry(0.115, 0.02, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0xe2b6a0, roughness: 0.7 }),
  );
  strap.rotation.y = Math.PI / 2;
  strap.position.x = 0.02;
  group.add(strap);
  return group;
}

function energyMesh() {
  const group = new THREE.Group();
  const can = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.3, 14),
    new THREE.MeshStandardMaterial({ color: 0x18d7a4, metalness: 0.6, roughness: 0.3 }),
  );
  group.add(can);
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.078, 0.078, 0.12, 14),
    new THREE.MeshStandardMaterial({ color: 0xffe24b, roughness: 0.5 }),
  );
  group.add(label);
  const tab = new THREE.Mesh(
    new THREE.TorusGeometry(0.03, 0.012, 6, 10),
    new THREE.MeshStandardMaterial({ color: 0xd7dde3, metalness: 0.7, roughness: 0.3 }),
  );
  tab.rotation.x = Math.PI / 2;
  tab.position.y = 0.17;
  group.add(tab);
  return group;
}

function medkitMesh() {
  const group = new THREE.Group();
  const kit = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.22, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.5 }),
  );
  group.add(kit);
  const crossMaterial = new THREE.MeshStandardMaterial({ color: 0xe23b3b, roughness: 0.4 });
  const vertical = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.02), crossMaterial);
  vertical.position.z = 0.075;
  group.add(vertical);
  const horizontal = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.02), crossMaterial);
  horizontal.position.z = 0.075;
  group.add(horizontal);
  return group;
}

function bombMesh() {
  const group = new THREE.Group();
  const stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.42, 12),
    new THREE.MeshStandardMaterial({ color: 0xc4372c, roughness: 0.55 }),
  );
  group.add(stick);
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10),
    new THREE.MeshStandardMaterial({ color: 0x6d6f74, metalness: 0.6, roughness: 0.35 }),
  );
  cap.position.y = 0.24;
  group.add(cap);
  const fuse = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.16, 8),
    new THREE.MeshStandardMaterial({ color: 0xd8c290, roughness: 0.9 }),
  );
  fuse.position.set(0.03, 0.34, 0);
  fuse.rotation.z = -0.4;
  group.add(fuse);
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.082, 0.06, 12),
    new THREE.MeshStandardMaterial({ color: 0xe9d8bd, roughness: 0.6 }),
  );
  band.position.y = -0.05;
  group.add(band);
  return group;
}

function grenadeMesh() {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0x3d5a3a, roughness: 0.55 }),
  );
  body.scale.y = 1.15;
  group.add(body);
  for (const ring of [-0.03, 0, 0.03]) {
    const groove = new THREE.Mesh(
      new THREE.TorusGeometry(0.082, 0.008, 6, 18),
      new THREE.MeshStandardMaterial({ color: 0x2c422b, roughness: 0.6 }),
    );
    groove.rotation.x = Math.PI / 2;
    groove.position.y = ring;
    group.add(groove);
  }
  const lever = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.09, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x9aa2ab, metalness: 0.7, roughness: 0.35 }),
  );
  lever.position.set(0.02, 0.11, 0);
  lever.rotation.z = 0.3;
  group.add(lever);
  const pinRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.028, 0.007, 6, 12),
    new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.75, roughness: 0.3 }),
  );
  pinRing.position.set(-0.03, 0.13, 0);
  group.add(pinRing);
  const spoon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.07, 8),
    new THREE.MeshStandardMaterial({ color: 0x6d6f74, metalness: 0.6, roughness: 0.35 }),
  );
  spoon.position.y = 0.11;
  group.add(spoon);
  return group;
}

function molotovMesh() {
  const group = new THREE.Group();
  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.075, 0.24, 12),
    new THREE.MeshStandardMaterial({ color: 0x7fa055, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.9 }),
  );
  group.add(bottle);
  const fuel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.07, 0.15, 12),
    new THREE.MeshStandardMaterial({ color: 0xd9772b, roughness: 0.4 }),
  );
  fuel.position.y = -0.03;
  group.add(fuel);
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.045, 0.1, 10),
    new THREE.MeshStandardMaterial({ color: 0x7fa055, roughness: 0.25, transparent: true, opacity: 0.9 }),
  );
  neck.position.y = 0.17;
  group.add(neck);
  const cloth = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xd8c290, roughness: 0.95 }),
  );
  cloth.position.y = 0.23;
  group.add(cloth);
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.025, 0.09, 8),
    new THREE.MeshBasicMaterial({ color: 0xffa53d }),
  );
  flame.position.set(0.01, 0.31, 0);
  flame.rotation.z = 0.2;
  group.add(flame);
  for (const ring of [-0.06, 0.02]) {
    const tape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.062, 0.062, 0.02, 12),
      new THREE.MeshStandardMaterial({ color: 0xc4372c, roughness: 0.6 }),
    );
    tape.position.y = ring;
    group.add(tape);
  }
  return group;
}

function c4Mesh() {
  const group = new THREE.Group();
  const block = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.1, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xd8d3bd, roughness: 0.7 }),
  );
  group.add(block);
  const tape = new THREE.Mesh(
    new THREE.BoxGeometry(0.224, 0.034, 0.144),
    new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.6 }),
  );
  tape.position.y = 0.01;
  group.add(tape);
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.05, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x2a2e33, metalness: 0.5, roughness: 0.4 }),
  );
  receiver.position.set(0.08, 0.07, 0);
  group.add(receiver);
  const light = new THREE.Mesh(
    new THREE.SphereGeometry(0.012, 8, 6),
    new THREE.MeshBasicMaterial({ color: 0xff2d2d }),
  );
  light.position.set(0.08, 0.1, 0);
  group.add(light);
  const antenna = new THREE.Mesh(
    new THREE.CylinderGeometry(0.004, 0.004, 0.1, 6),
    new THREE.MeshStandardMaterial({ color: 0x9aa2ab, metalness: 0.7, roughness: 0.35 }),
  );
  antenna.position.set(-0.08, 0.09, 0);
  antenna.rotation.z = -0.25;
  group.add(antenna);
  return group;
}

function vestMesh() {
  const group = new THREE.Group();
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.4, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x3c5a3f, roughness: 0.6 }),
  );
  group.add(plate);
  const collar = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.07, 0.13),
    new THREE.MeshStandardMaterial({ color: 0x2c4230, roughness: 0.6 }),
  );
  collar.position.y = 0.22;
  group.add(collar);
  const emblem = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.12, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xffd24b, metalness: 0.5, roughness: 0.35 }),
  );
  emblem.position.z = 0.07;
  group.add(emblem);
  return group;
}

export const ITEMS = [
  { id: 'rookie-belt', name: 'Cinturón de Novato', type: 'belt', damage: 1, reach: 0, cooldown: 0, price: 0, createMesh: () => beltMesh(0x343a40, 0xb8bec5) },
  { id: 'street-belt', name: 'Cinturón Callejero', type: 'belt', damage: 3, reach: 0.1, cooldown: -20, price: 250, createMesh: () => beltMesh(0x8c4a24, 0xf0bd45) },
  { id: 'cloud-belt', name: 'Cinturón del Cielo', type: 'belt', damage: 6, reach: 0.2, cooldown: -35, price: 600, createMesh: () => beltMesh(0x3157aa, 0x67e6ff) },
  { id: 'champion-belt', name: 'Cinturón de Campeón', type: 'belt', damage: 10, reach: 0.25, cooldown: -55, price: 1200, createMesh: () => beltMesh(0x71213f, 0xffd24b) },
  { id: 'bandage', name: '🩹 Vendas Rápidas', type: 'tactic', slot: 'heal', price: 80, heal: 0.25, createMesh: bandageMesh },
  { id: 'energy', name: '⚡ Bebida Energética', type: 'tactic', price: 120, speedBoost: 15, speedMultiplier: 1.35, createMesh: energyMesh },
  { id: 'medkit', name: '🏥 Botiquín', type: 'tactic', slot: 'heal', price: 200, heal: 0.6, createMesh: medkitMesh },
  { id: 'grenade', name: '🧨 Granada de Mano', type: 'tactic', slot: 'explosive', price: 180, fuse: 2.5, blastRadius: 5, blastDamage: 55, createMesh: grenadeMesh },
  { id: 'bomb', name: '💣 Dinamita con Mecha', type: 'tactic', slot: 'explosive', price: 250, fuse: 3, blastRadius: 6, blastDamage: 65, createMesh: bombMesh },
  { id: 'molotov', name: '🔥 Cóctel Molotov', type: 'tactic', slot: 'explosive', price: 300, burnTime: 5, burnRadius: 3, burnDamage: 14, createMesh: molotovMesh },
  { id: 'c4', name: '📡 Carga C4 Remota', type: 'tactic', slot: 'explosive', price: 450, blastRadius: 6.5, blastDamage: 85, createMesh: c4Mesh },
  { id: 'vest', name: '🛡️ Chaleco de Luchador', type: 'tactic', price: 400, shield: 50, createMesh: vestMesh },
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((item) => [item.id, item]));
