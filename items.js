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
  { id: 'bandage', name: '🩹 Vendas Rápidas', type: 'tactic', price: 80, heal: 0.25, createMesh: bandageMesh },
  { id: 'energy', name: '⚡ Bebida Energética', type: 'tactic', price: 120, speedBoost: 15, speedMultiplier: 1.35, createMesh: energyMesh },
  { id: 'medkit', name: '🏥 Botiquín', type: 'tactic', price: 200, heal: 0.6, createMesh: medkitMesh },
  { id: 'bomb', name: '💣 Bomba / Dinamita', type: 'tactic', price: 250, fuse: 3, blastRadius: 6, blastDamage: 65, createMesh: bombMesh },
  { id: 'vest', name: '🛡️ Chaleco de Luchador', type: 'tactic', price: 400, shield: 50, createMesh: vestMesh },
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((item) => [item.id, item]));
