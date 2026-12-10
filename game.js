import * as THREE from 'three';
import { WEAPONS, WEAPON_BY_ID } from './weapons.js';
import { ITEMS, ITEM_BY_ID } from './items.js';
import { createVision } from './vision.js';
import * as Boxity from './boxity.js';
import './styles.css';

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
floor(skyGroup, [70, 70], 0x68c8b3, 65);
box(skyGroup, [70, 1.1, 70], 0xe6f8ff, [0, 64.35, 0]);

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
box(skyGroup, [0.32, 0.32, 0.32], 0x444851, [-9, 65.16, 0]);
const bag = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 1.85, 16), mat(0x913a38));
bag.position.set(-9, 66.15, 0);
bag.castShadow = true;
skyGroup.add(bag);
const bagTop = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 10), mat(0x913a38));
bagTop.position.set(-9, 67.05, 0);
skyGroup.add(bagTop);
box(skyGroup, [1, 0.12, 0.12], 0x777b83, [-9, 67.17, 0]);

// The portal is a visible gateway at the edge of the sky platform.
const portal = new THREE.Group();
const portalFrame = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.18, 12, 32), mat(0xffd875));
portalFrame.position.set(0, 2.1, 0);
portal.add(portalFrame);
const portalGlow = new THREE.Mesh(
  new THREE.CircleGeometry(1.55, 32),
  new THREE.MeshBasicMaterial({ color: 0x9861ee, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
);
portalGlow.position.set(0, 2.1, -0.05);
portal.add(portalGlow);
portal.position.set(9, 65.1, -3);
skyGroup.add(portal);

// Colorful town center and street-fight ring.
floor(townGroup, [200, 200], 0x69b862, 0);
box(townGroup, [20, 0.14, 20], 0xe9d296, [0, 0.07, 0]);
for (const [x, z] of [[-13, 0], [13, 0], [0, -13], [0, 13]]) {
  box(townGroup, [5, 0.1, 5], 0xd3c099, [x, 0.08, z]);
}
const ring = new THREE.Group();
box(ring, [11, 0.35, 11], 0xb34b46, [0, 0.25, -25]);
box(ring, [9.5, 0.12, 9.5], 0xe6d7bd, [0, 0.49, -25]);
for (const x of [-5.2, 5.2]) for (const z of [-30.2, -19.8]) {
  box(ring, [0.35, 2.6, 0.35], 0xc94343, [x, 1.75, z]);
}
for (const y of [0.95, 1.55, 2.15]) {
  for (const z of [-30.2, -19.8]) box(ring, [10.4, 0.07, 0.07], 0xe9d8bd, [0, y, z]);
  for (const x of [-5.2, 5.2]) box(ring, [0.07, 0.07, 10.4], 0xe9d8bd, [x, y, -25]);
}
townGroup.add(ring);

const houses = [];
const houseColors = [0xff8a66, 0xf4ca62, 0x69a9e8, 0xc18ae0, 0x74c894, 0xf28faf];
for (let i = 0; i < 12; i += 1) {
  const angle = i * Math.PI * 2 / 12;
  const x = Math.cos(angle) * 32;
  const z = Math.sin(angle) * 32;
  const width = i % 3 === 0 ? 9 : 7;
  const depth = i % 3 === 0 ? 8 : 7;
  const height = 3.5 + (i % 3) * 0.25;
  const house = new THREE.Group();
  box(house, [width, height, depth], houseColors[i % houseColors.length], [0, height / 2, 0]);
  box(house, [width + 0.55, 0.55, depth + 0.55], 0x854447, [0, height + 0.25, 0]);
  box(house, [width * 0.22, 1.65, 0.12], 0x5c342c, [0, 0.85, depth / 2 + 0.065]);
  for (const side of [-1, 1]) box(house, [0.85, 0.8, 0.1], 0x9be2f3, [side * width * 0.3, 2.2, depth / 2 + 0.08]);

  // Broad steps make the flat roof reachable; the matching height map is used by player movement.
  const stairLength = 4;
  const stairStart = depth / 2 + 0.4;
  for (let step = 0; step < 5; step += 1) {
    const stepHeight = (height + 0.5) * (step + 1) / 5;
    const stepZ = stairStart + (step + 0.5) * stairLength / 5;
    box(house, [2.1, stepHeight, stairLength / 5 + 0.04], 0xb68b60, [0, stepHeight / 2, stepZ]);
  }
  house.position.set(x, 0, z);
  house.rotation.y = -angle;
  townGroup.add(house);
  houses.push({ x, z, angle, width, depth, roofHeight: height + 0.525, stairLength });
}

// Weapons can be found around the plaza, the ring and rooftops.
for (let i = 0; i < WEAPONS.length - 1; i += 1) {
  const angle = i * Math.PI / 4;
  const weapon = WEAPONS[i + 1];
  const mesh = weapon.createMesh();
  mesh.scale.setScalar(0.85);
  mesh.position.set(Math.cos(angle) * 15, 0.65, Math.sin(angle) * 15 - 5);
  mesh.rotation.y = angle;
  townGroup.add(mesh);
  const marker = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20), mat(0xffd75e));
  marker.position.set(mesh.position.x, 0.05, mesh.position.z);
  townGroup.add(marker);
}

function floorAt(x, z) {
  let height = 0;
  for (const house of houses) {
    const dx = x - house.x;
    const dz = z - house.z;
    const cos = Math.cos(house.angle);
    const sin = Math.sin(house.angle);
    const localX = dx * cos - dz * sin;
    const localZ = dx * sin + dz * cos;
    if (Math.abs(localX) <= house.width / 2 && Math.abs(localZ) <= house.depth / 2) {
      height = Math.max(height, house.roofHeight);
    }
    const stairStart = house.depth / 2 + 0.25;
    const stairEnd = stairStart + house.stairLength;
    if (Math.abs(localX) < 1.15 && localZ >= stairStart && localZ <= stairEnd) {
      const progress = (localZ - stairStart) / house.stairLength;
      height = Math.max(height, house.roofHeight * progress);
    }
  }
  if (Math.abs(x) < 5.3 && z < -20 && z > -30) height = Math.max(height, 0.49);
  return height;
}

function createAvatar(color = 0x3574c5) {
  const root = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 0.58, 5, 10), mat(color));
  body.position.y = 1.03;
  body.castShadow = true;
  root.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), mat(0xe4b99a));
  head.position.y = 1.8;
  head.castShadow = true;
  root.add(head);
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.45, 4, 8), mat(0x303b50));
    leg.position.set(side * 0.2, 0.43, 0);
    root.add(leg);
  }
  return { root, head };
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
const profile = {
  health: Number(saved.health) || 100,
  maxHealth: Number(saved.maxHealth) || 100,
  money: Number(saved.money) || 0,
  kills: Number(saved.kills) || 0,
  rebirths: Number(saved.rebirths) || 0,
  strength: Number(saved.strength) || 0,
  weaponId: WEAPON_BY_ID[saved.weaponId] ? saved.weaponId : 'fists',
  ownedWeapons: Array.isArray(saved.ownedWeapons) ? [...new Set(['fists', ...saved.ownedWeapons])] : ['fists'],
  ownedItems: Array.isArray(saved.ownedItems) ? [...new Set(['rookie-belt', ...saved.ownedItems])] : ['rookie-belt'],
  itemId: saved.itemId || 'rookie-belt',
  supplies: {
    medkit: Math.max(0, Number(saved.supplies?.medkit ?? 1)) || 0,
    bomb: Math.max(0, Number(saved.supplies?.bomb ?? 1)) || 0,
  },
};
profile.maxHealth = Math.max(100, profile.maxHealth);
profile.health = Math.min(profile.maxHealth, profile.health);

const local = createAvatar();
scene.add(local.root);
const vision = createVision({ camera, playerRoot: local.root, head: local.head, canvas });
const localRoot = local.root;
localRoot.position.set(0, 65, 8);

const others = [];
let roomSize = 1;
let fightOpen = false;
let practiceMode = false;
let zone = 'sky';
let verticalVelocity = 0;
let grounded = false;
let attackAt = 0;
let trainingAt = 0;
let toastTimer;
const keys = new Set();
const touchKeys = new Set();
let blocking = false;
let pointer = null;
let lastPointer = null;
let lastStateSent = 0;
const bombs = [];

const ui = {
  room: document.querySelector('#room-count'),
  status: document.querySelector('#room-status'),
  health: document.querySelector('#health'),
  damage: document.querySelector('#damage'),
  money: document.querySelector('#money'),
  kills: document.querySelector('#kills'),
  medkits: document.querySelector('#medkits'),
  bombs: document.querySelector('#bombs'),
  rebirths: document.querySelector('#rebirths'),
  rebirth: document.querySelector('#rebirth'),
  zone: document.querySelector('#zone'),
  weapon: document.querySelector('#weapon-label'),
  catalog: document.querySelector('#catalog'),
  training: document.querySelector('#training'),
  portal: document.querySelector('#portal'),
  toast: document.querySelector('#toast'),
  dev: document.querySelector('#dev-simulate'),
  practice: document.querySelector('#practice-bots'),
};

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('visible'), 1800);
}

function effectiveDamage() {
  const weapon = WEAPON_BY_ID[profile.weaponId];
  const item = ITEMS.find((entry) => entry.id === profile.itemId) ?? ITEMS[0];
  return Math.round((weapon.damage + profile.strength + (item.damage ?? 0)) * (1 + profile.rebirths * 0.2));
}

function currentWeapon() {
  return WEAPON_BY_ID[profile.weaponId] ?? WEAPON_BY_ID.fists;
}

function persist() {
  Boxity.saveData('profile', profile);
}

function renderCatalog() {
  ui.catalog.replaceChildren();
  for (const entry of [...WEAPONS, ...ITEMS]) {
    const row = document.createElement('div');
    row.className = 'catalog-item';
    const label = document.createElement('span');
    const button = document.createElement('button');
    if (entry.type === 'tactic') {
      label.textContent = `${entry.name} · x${profile.supplies[entry.id] ?? 0} · $${entry.price}`;
      button.textContent = 'Comprar +1';
      button.addEventListener('click', () => {
        if (profile.money < entry.price) {
          showToast('No tienes suficiente dinero.');
          return;
        }
        profile.money -= entry.price;
        profile.supplies[entry.id] = (profile.supplies[entry.id] ?? 0) + 1;
        persist();
        refreshHud();
        renderCatalog();
        showToast(`${entry.name} comprado (llevas ${profile.supplies[entry.id]}).`);
      });
    } else {
      const isBelt = entry.type === 'belt';
      const owned = isBelt ? profile.ownedItems.includes(entry.id) : profile.ownedWeapons.includes(entry.id);
      const selected = isBelt ? profile.itemId === entry.id : profile.weaponId === entry.id;
      label.textContent = `${entry.name} · ${entry.price ? `$${entry.price}` : 'Gratis'}`;
      button.textContent = selected ? 'Equipado' : owned ? 'Equipar' : 'Comprar';
      button.disabled = selected;
      button.addEventListener('click', () => {
        const ownedList = isBelt ? profile.ownedItems : profile.ownedWeapons;
        if (!ownedList.includes(entry.id)) {
          if (profile.money < entry.price) {
            showToast('No tienes suficiente dinero.');
            return;
          }
          profile.money -= entry.price;
          ownedList.push(entry.id);
        }
        if (isBelt) profile.itemId = entry.id;
        else profile.weaponId = entry.id;
        persist();
        refreshHud();
        renderCatalog();
        if (!isBelt) vision.rig.setWeapon(profile.weaponId === 'fists' ? null : entry.createMesh());
        showToast(`${entry.name} equipado.`);
      });
    }
    row.append(label, button);
    ui.catalog.append(row);
  }
}

function refreshHud() {
  const weapon = currentWeapon();
  const roomLabel = `${roomSize}/16`;
  ui.room.textContent = roomLabel;
  ui.status.textContent = fightOpen
    ? '🔥 ¡Combate Todos contra Todos abierto en el pueblo!'
    : `⏳ Esperando jugadores: ${roomSize}/3 mínimo para iniciar la pelea en el pueblo`;
  ui.health.textContent = `${Math.ceil(profile.health)} / ${profile.maxHealth}`;
  ui.damage.textContent = effectiveDamage();
  ui.money.textContent = `$${profile.money}`;
  ui.kills.textContent = profile.kills;
  ui.medkits.textContent = profile.supplies.medkit ?? 0;
  ui.bombs.textContent = profile.supplies.bomb ?? 0;
  ui.rebirths.textContent = profile.rebirths;
  ui.zone.textContent = zone === 'sky' ? 'Lobby en el Cielo · y = 65' : 'Pueblo-Ciudad · y = 0';
  ui.weapon.textContent = `${weapon.name} · ${ITEMS.find((item) => item.id === profile.itemId)?.name ?? ''}`;
  ui.training.hidden = zone !== 'sky';
  ui.portal.hidden = zone !== 'sky' || (!fightOpen && !practiceMode);
  ui.rebirth.disabled = profile.money < 1500;
}

function addBot(index, position, practice = false) {
  const avatar = createAvatar([0xb94f51, 0x8c58bd, 0x31968e][index % 3]);
  avatar.root.position.set(position.x, position.y, position.z);
  const bar = createHealthBar();
  bar.group.position.y = 2.35;
  avatar.root.add(bar.group);
  scene.add(avatar.root);
  others.push({
    id: practice ? `practice-bot-${index}` : `dev-bot-${index}`,
    root: avatar.root,
    head: avatar.head,
    health: 100,
    maxHealth: 100,
    damage: practice ? 6 : 8,
    yaw: 0,
    nextAttack: 0,
    respawnAt: 0,
    alive: true,
    isBot: true,
    practice,
    bar,
  });
}

function startFight() {
  if (fightOpen) return;
  fightOpen = true;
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

function changeZone(nextZone) {
  zone = nextZone;
  if (nextZone === 'town') {
    localRoot.position.set(0, 0, 10);
    verticalVelocity = 0;
    showToast(fightOpen ? '¡El Todos contra Todos ha comenzado!' : 'Modo práctica: 4 bots te esperan en el pueblo.');
  } else {
    localRoot.position.set(0, 65, 8);
    verticalVelocity = 0;
    profile.health = profile.maxHealth;
    showToast('Has vuelto al Lobby en el Cielo.');
  }
  refreshHud();
}

function nearestOpponent(maxDistance = Infinity) {
  let best = null;
  let bestDistance = maxDistance;
  for (const opponent of others) {
    if (!opponent.alive) continue;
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

function attack() {
  const now = performance.now();
  const weapon = currentWeapon();
  const belt = ITEMS.find((item) => item.id === profile.itemId) ?? ITEMS[0];
  if (now < attackAt) return;
  attackAt = now + Math.max(230, weapon.cooldown + (belt.cooldown ?? 0));
  vision.rig.play('attack', now);
  const target = nearestOpponent(weapon.reach + belt.reach);
  if (!target || zone !== 'town') return;
  target.opponent.health -= effectiveDamage();
  if (target.opponent.health <= 0) {
    defeatOpponent(target.opponent, now);
    showToast('¡Victoria! +$100');
    refreshHud();
  } else {
    showToast(`Golpe: ${effectiveDamage()} de daño`);
  }
}

function respawn() {
  profile.health = profile.maxHealth;
  persist();
  changeZone('sky');
}

function takeDamage(amount) {
  if (blocking) amount *= 0.35;
  profile.health = Math.max(0, profile.health - amount);
  if (profile.health <= 0) respawn();
  refreshHud();
}

function defeatOpponent(opponent, now) {
  opponent.alive = false;
  opponent.root.visible = false;
  opponent.respawnAt = now + 5000;
  profile.kills += 1;
  profile.money += 100;
  persist();
}

function useMedkit() {
  if ((profile.supplies.medkit ?? 0) <= 0) {
    showToast('No tienes botiquines. Cómpralos en la armería.');
    return;
  }
  if (profile.health >= profile.maxHealth) {
    showToast('Ya tienes la salud completa.');
    return;
  }
  profile.supplies.medkit -= 1;
  profile.health = Math.min(profile.maxHealth, profile.health + Math.round(profile.maxHealth * (ITEM_BY_ID.medkit.heal ?? 0.5)));
  persist();
  refreshHud();
  showToast(`🩹 Botiquín usado: ${Math.ceil(profile.health)} / ${profile.maxHealth} HP.`);
}

function throwBomb() {
  if ((profile.supplies.bomb ?? 0) <= 0) {
    showToast('No tienes dinamita. Cómprala en la armería.');
    return;
  }
  profile.supplies.bomb -= 1;
  persist();
  refreshHud();
  vision.rig.play('attack');
  const config = ITEM_BY_ID.bomb;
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
    zoneMesh: dangerZone,
    velocity: new THREE.Vector3(-Math.sin(yaw) * 5, 3.4, -Math.cos(yaw) * 5),
    ground,
    fuseEnd: performance.now() + config.fuse * 1000,
    flash: null,
  });
  showToast('💣 Dinamita encendida: ¡aléjate, el daño alcanza a todos!');
}

function detonate(bomb, now) {
  const config = ITEM_BY_ID.bomb;
  const center = bomb.zoneMesh.position;
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xffb14d, transparent: true, opacity: 0.85 }),
  );
  flash.position.set(center.x, center.y + 0.9, center.z);
  scene.add(flash);
  bomb.flash = flash;
  bomb.mesh.visible = false;
  bomb.zoneMesh.visible = false;
  for (const opponent of others) {
    if (!opponent.alive) continue;
    const distance = Math.hypot(opponent.root.position.x - center.x, opponent.root.position.z - center.z);
    if (distance > config.blastRadius) continue;
    opponent.health -= config.blastDamage;
    if (opponent.health <= 0) defeatOpponent(opponent, now);
  }
  const playerDistance = Math.hypot(localRoot.position.x - center.x, localRoot.position.z - center.z);
  if (playerDistance <= config.blastRadius) takeDamage(config.blastDamage);
  persist();
  refreshHud();
  showToast('💥 ¡La dinamita estalló!');
}

function updateBombs(dt, now) {
  for (let index = bombs.length - 1; index >= 0; index -= 1) {
    const bomb = bombs[index];
    if (bomb.flash) {
      bomb.flash.scale.addScalar(dt * 13);
      bomb.flash.material.opacity -= dt * 1.9;
      if (bomb.flash.material.opacity <= 0) {
        scene.remove(bomb.flash, bomb.mesh, bomb.zoneMesh);
        bombs.splice(index, 1);
      }
      continue;
    }
    bomb.velocity.y -= 18 * dt;
    bomb.mesh.position.addScaledVector(bomb.velocity, dt);
    if (bomb.mesh.position.y <= bomb.ground + 0.14) {
      bomb.mesh.position.y = bomb.ground + 0.14;
      bomb.velocity.set(0, 0, 0);
    } else {
      bomb.zoneMesh.position.x = bomb.mesh.position.x;
      bomb.zoneMesh.position.z = bomb.mesh.position.z;
    }
    bomb.mesh.rotation.y += dt * 5;
    const pulse = 0.5 + 0.5 * Math.sin(now / 110);
    bomb.zoneMesh.material.opacity = 0.16 + pulse * 0.3;
    bomb.zoneMesh.scale.setScalar(0.9 + pulse * 0.1);
    if (now >= bomb.fuseEnd) detonate(bomb, now);
  }
}

function interact() {
  const now = performance.now();
  if (zone === 'sky' && Math.hypot(localRoot.position.x + 9, localRoot.position.z) < 2.2 && now - trainingAt > 1800) {
    trainingAt = now;
    profile.strength += 1;
    profile.maxHealth += 5;
    profile.health = Math.min(profile.maxHealth, profile.health + 15);
    persist();
    refreshHud();
    showToast(`Entrenamiento: Fuerza ${profile.strength} · Salud máxima ${profile.maxHealth}`);
    return;
  }
  if (zone === 'sky' && Math.hypot(localRoot.position.x - 9, localRoot.position.z + 3) < 3.2) {
    if (fightOpen || practiceMode) changeZone('town');
    else showToast('El portal se abrirá cuando haya 3 luchadores.');
    return;
  }
  if (zone === 'town') {
    const weapon = nearestTownWeapon();
    if (weapon) {
      const entry = WEAPONS.find((item) => item.id === weapon.userData.weaponId);
      if (entry && profile.ownedWeapons.includes(entry.id)) {
        profile.weaponId = entry.id;
        persist();
        renderCatalog();
        vision.rig.setWeapon(entry.id === 'fists' ? null : entry.createMesh());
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

for (let i = 0; i < WEAPONS.length - 1; i += 1) {
  const weapon = WEAPONS[i + 1];
  // The weapon mesh is stored as a direct town child with a pickup id.
  const pickup = townGroup.children.find((child) =>
    child.position.x === Math.cos(i * Math.PI / 4) * 15 &&
    child.position.z === Math.sin(i * Math.PI / 4) * 15 - 5);
  if (pickup) pickup.userData.weaponId = weapon.id;
}

function setAction(name, active) {
  if (name === 'attack' && active) attack();
  if (name === 'block') {
    blocking = active;
    if (active) vision.rig.play('block');
  }
  if (name === 'jump' && active && grounded) {
    verticalVelocity = 7.5;
    grounded = false;
  }
}

document.addEventListener('keydown', (event) => {
  keys.add(event.code);
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) event.preventDefault();
  if (event.code === 'KeyE' && !event.repeat) interact();
  if (event.code === 'Digit1' || event.code === 'Numpad1') useMedkit();
  if (event.code === 'Digit2' || event.code === 'Numpad2') throwBomb();
  if (event.code === 'Space' && !event.repeat) setAction('jump', true);
});
document.addEventListener('keyup', (event) => keys.delete(event.code));
window.addEventListener('blur', () => { keys.clear(); touchKeys.clear(); blocking = false; });
canvas.addEventListener('contextmenu', (event) => event.preventDefault());
canvas.addEventListener('mousedown', (event) => {
  if (event.button === 0) setAction('attack', true);
  if (event.button === 2) setAction('block', true);
});
window.addEventListener('mouseup', (event) => { if (event.button === 2) setAction('block', false); });

for (const button of document.querySelectorAll('[data-move]')) {
  const direction = button.dataset.move;
  button.addEventListener('pointerdown', (event) => { event.preventDefault(); touchKeys.add(direction); });
  for (const eventName of ['pointerup', 'pointercancel', 'pointerleave']) {
    button.addEventListener(eventName, () => touchKeys.delete(direction));
  }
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
    if (button.dataset.supply === 'medkit') useMedkit();
    else throwBomb();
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
ui.portal.addEventListener('click', () => (fightOpen || practiceMode) ? changeZone('town') : showToast('Espera a que se unan 3 luchadores.'));
ui.dev.hidden = !Boxity.isCreator();
ui.dev.addEventListener('click', () => {
  if (fightOpen) return;
  roomSize = 3;
  refreshHud();
  startFight();
});
ui.practice.hidden = !Boxity.isCreator();
ui.practice.addEventListener('click', () => {
  practiceMode = !practiceMode;
  ui.practice.textContent = practiceMode ? '🤖 4 Bots de Práctica: ON' : '🤖 4 Bots de Práctica: OFF';
  if (practiceMode) {
    for (let index = 0; index < 4; index += 1) {
      addBot(index, { x: Math.random() * 18 - 9, y: 0, z: Math.random() * 18 - 9 }, true);
    }
    showToast('🤖 4 bots de práctica te esperan en el pueblo.');
  } else {
    for (let index = others.length - 1; index >= 0; index -= 1) {
      if (!others[index].practice) continue;
      scene.remove(others[index].root);
      others.splice(index, 1);
    }
    showToast('Bots de práctica desactivados.');
  }
  refreshHud();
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

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();
if (profile.weaponId !== 'fists') vision.rig.setWeapon(currentWeapon().createMesh());
renderCatalog();
refreshHud();

const clock = new THREE.Clock();
function updateBots(dt, now) {
  if (zone !== 'town' || (!fightOpen && !practiceMode)) return;
  for (const opponent of others) {
    opponent.bar.group.lookAt(camera.position);
    const ratio = Math.max(0, Math.min(1, opponent.health / opponent.maxHealth));
    opponent.bar.fill.scale.x = Math.max(ratio, 0.001);
    opponent.bar.fill.position.x = -(1 - ratio) * 0.53;
    if (!opponent.alive) {
      if (now >= opponent.respawnAt) {
        opponent.alive = true;
        opponent.health = opponent.maxHealth;
        opponent.root.visible = true;
        opponent.root.position.set(Math.random() * 18 - 9, 0, -Math.random() * 16 - 4);
      }
      continue;
    }
    const dx = localRoot.position.x - opponent.root.position.x;
    const dz = localRoot.position.z - opponent.root.position.z;
    const distance = Math.hypot(dx, dz);
    if (distance > 1.65) {
      opponent.root.position.x += dx / distance * dt * 1.8;
      opponent.root.position.z += dz / distance * dt * 1.8;
      opponent.root.rotation.y = Math.atan2(dx, dz);
    } else if (now > opponent.nextAttack) {
      opponent.nextAttack = now + 1400;
      takeDamage(opponent.damage);
    }
  }
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now();
  const movingForward = keys.has('KeyW') || keys.has('ArrowUp') || touchKeys.has('forward');
  const movingBack = keys.has('KeyS') || keys.has('ArrowDown') || touchKeys.has('back');
  const movingLeft = keys.has('KeyA') || keys.has('ArrowLeft') || touchKeys.has('left');
  const movingRight = keys.has('KeyD') || keys.has('ArrowRight') || touchKeys.has('right');
  const forward = Number(movingForward) - Number(movingBack);
  const sideways = Number(movingRight) - Number(movingLeft);
  const speed = keys.has('ShiftLeft') ? 8 : 5.5;
  const length = Math.hypot(forward, sideways) || 1;
  const yaw = vision.yaw;
  localRoot.position.x += (-Math.sin(yaw) * forward + Math.cos(yaw) * sideways) / length * speed * dt;
  localRoot.position.z += (-Math.cos(yaw) * forward - Math.sin(yaw) * sideways) / length * speed * dt;
  if (zone === 'town') {
    localRoot.position.x = THREE.MathUtils.clamp(localRoot.position.x, -90, 90);
    localRoot.position.z = THREE.MathUtils.clamp(localRoot.position.z, -90, 90);
    const ground = floorAt(localRoot.position.x, localRoot.position.z);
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
  } else {
    localRoot.position.x = THREE.MathUtils.clamp(localRoot.position.x, -32, 32);
    localRoot.position.z = THREE.MathUtils.clamp(localRoot.position.z, -32, 32);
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
  if (zone === 'sky' && (fightOpen || practiceMode) && Math.hypot(localRoot.position.x - 9, localRoot.position.z + 3) < 2.3) ui.portal.textContent = 'Saltar al pueblo (E)';
  else ui.portal.textContent = 'Saltar al pueblo';

  vision.rig.update(now);
  updateBots(dt, now);
  updateBombs(dt, now);
  if (now - lastStateSent > 100) {
    Boxity.sendPlayerState({
      id: playerData?.id,
      position: { x: localRoot.position.x, y: localRoot.position.y, z: localRoot.position.z },
      health: profile.health,
      zone,
    });
    lastStateSent = now;
  }
  renderer.render(scene, camera);
}
animate();