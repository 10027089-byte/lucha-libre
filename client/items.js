import * as THREE from 'three';

export const ITEMS = [
  { id: 'grenade', name: '🧨 Granada', slot: 'explosive', price: 180, desc: 'Explota a los 2.5s con daño en área.', stack: 3 },
  { id: 'dynamite', name: '💣 Dinamita', slot: 'explosive', price: 250, desc: 'Se planta en el suelo y explota a los 3s.', stack: 3 },
  { id: 'molotov', name: '🔥 Molotov', slot: 'explosive', price: 300, desc: 'Zona de fuego durante 5s.', stack: 2 },
  { id: 'c4', name: '📡 C4', slot: 'explosive', price: 450, desc: 'Se pega y detonas con [Q] o [4].', stack: 2 },
  { id: 'bandage', name: '🩹 Vendas', slot: 'heal', price: 80, desc: '+25% de HP al usar.', stack: 4 },
  { id: 'medkit', name: '🏥 Botiquín', slot: 'heal', price: 200, desc: '+60% de HP al usar.', stack: 2 },
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((item) => [item.id, item]));

const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: opts.rough ?? 0.6, metalness: opts.metal ?? 0.2, emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissiveIntensity ?? 1 });

function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = false;
  return mesh;
}

function cyl(rt, rb, h, material, x = 0, y = 0, z = 0, seg = 12) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  mesh.position.set(x, y, z);
  return mesh;
}

export function buildItemModel(id) {
  const group = new THREE.Group();
  const grip = new THREE.Object3D();
  grip.name = 'grip';

  if (id === 'grenade') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), mat(0x3f5d3a, { rough: 0.5 }));
    body.scale.y = 1.25;
    group.add(body);
    group.add(cyl(0.028, 0.028, 0.05, mat(0x8a8f98, { metal: 0.8 }), 0, 0.13, 0));
    group.add(cyl(0.014, 0.014, 0.07, mat(0xb9bec7, { metal: 0.9 }), 0.035, 0.15, 0));
    group.add(new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 8, 14), mat(0xb9bec7, { metal: 0.9 })).translateX(0.05).translateY(0.17));
  } else if (id === 'dynamite') {
    const red = mat(0x9c2b23, { rough: 0.55 });
    for (let i = 0; i < 3; i++) group.add(cyl(0.035, 0.035, 0.3, red, (i - 1) * 0.075, 0, 0));
    group.add(box(0.24, 0.06, 0.09, mat(0x7a6a52), 0, -0.02, 0));
    const fuse = cyl(0.006, 0.006, 0.12, mat(0xd9cfa8), 0, 0.2, 0);
    fuse.rotation.z = 0.3;
    group.add(fuse);
  } else if (id === 'molotov') {
    const glass = new THREE.MeshStandardMaterial({ color: 0x7fae6a, transparent: true, opacity: 0.75, roughness: 0.2 });
    group.add(cyl(0.06, 0.075, 0.26, glass, 0, 0, 0));
    group.add(cyl(0.035, 0.035, 0.08, mat(0x8a5a2b), 0, 0.17, 0));
    const rag = cyl(0.014, 0.014, 0.12, mat(0xe8e2cf), 0.02, 0.26, 0);
    rag.rotation.z = 0.4;
    group.add(rag);
    const fuel = cyl(0.05, 0.065, 0.14, mat(0xc77b2e, { emissive: 0x552200 }), 0, -0.04, 0);
    group.add(fuel);
  } else if (id === 'c4') {
    group.add(box(0.22, 0.1, 0.12, mat(0x8f8a76, { rough: 0.8 })));
    group.add(box(0.1, 0.05, 0.02, mat(0x22262c, { rough: 0.4 }), 0, 0.02, 0.065));
    group.add(box(0.02, 0.03, 0.02, mat(0xff4444, { emissive: 0x881111 }), 0.035, 0.02, 0.08));
    group.add(box(0.02, 0.03, 0.02, mat(0x44ff44, { emissive: 0x114411 }), -0.035, 0.02, 0.08));
    const wire = cyl(0.005, 0.005, 0.2, mat(0xdd5555), 0.12, -0.02, 0);
    wire.rotation.z = Math.PI / 2;
    group.add(wire);
  } else if (id === 'medkit') {
    group.add(box(0.26, 0.18, 0.14, mat(0xe8e8e8, { rough: 0.45 })));
    group.add(box(0.14, 0.04, 0.02, mat(0xd0342c), 0, 0.03, 0.075));
    group.add(box(0.04, 0.12, 0.02, mat(0xd0342c), 0, 0.03, 0.075));
    group.add(box(0.28, 0.03, 0.16, mat(0xc9c9c9), 0, 0.105, 0));
  } else {
    group.add(cyl(0.05, 0.05, 0.18, mat(0xf0e6d2, { rough: 0.85 })));
    group.add(cyl(0.052, 0.052, 0.03, mat(0xd8cbb0), 0, 0.075, 0));
    group.add(cyl(0.052, 0.052, 0.03, mat(0xd8cbb0), 0, -0.045, 0));
  }

  group.add(grip);
  group.userData.grip = grip;
  return group;
}
