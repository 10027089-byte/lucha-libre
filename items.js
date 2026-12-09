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

export const ITEMS = [
  { id: 'rookie-belt', name: 'Cinturón de Novato', type: 'belt', damage: 1, reach: 0, cooldown: 0, price: 0, createMesh: () => beltMesh(0x343a40, 0xb8bec5) },
  { id: 'street-belt', name: 'Cinturón Callejero', type: 'belt', damage: 3, reach: 0.1, cooldown: -20, price: 250, createMesh: () => beltMesh(0x8c4a24, 0xf0bd45) },
  { id: 'cloud-belt', name: 'Cinturón del Cielo', type: 'belt', damage: 6, reach: 0.2, cooldown: -35, price: 600, createMesh: () => beltMesh(0x3157aa, 0x67e6ff) },
  { id: 'champion-belt', name: 'Cinturón de Campeón', type: 'belt', damage: 10, reach: 0.25, cooldown: -55, price: 1200, createMesh: () => beltMesh(0x71213f, 0xffd24b) },
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((item) => [item.id, item]));