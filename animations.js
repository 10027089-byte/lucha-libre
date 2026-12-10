import * as THREE from 'three';

const ARM_HOME = { x: 0.43, y: -0.42, z: -0.52 };
const ARM_LEFT_TWOH = { x: 0.26, y: -0.48, z: -1.0 };

function makeLimb(color, length, radius) {
  const limb = new THREE.Group();
  const upper = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.9, radius, length, 10),
    new THREE.MeshStandardMaterial({ color, roughness: 0.75 }),
  );
  upper.rotation.x = Math.PI / 2;
  upper.position.z = -length / 2;
  limb.add(upper);
  const hand = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.35, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xe7b899, roughness: 0.82 }),
  );
  hand.position.z = -length;
  limb.add(hand);
  return limb;
}

function smooth(edge0, edge1, value) {
  const t = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function createFirstPersonRig(camera) {
  const rig = new THREE.Group();
  const leftArm = makeLimb(0x315d9c, 0.57, 0.105);
  const rightArm = makeLimb(0x315d9c, 0.57, 0.105);
  leftArm.position.set(-ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);
  rightArm.position.set(ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);
  rig.add(leftArm, rightArm);
  camera.add(rig);

  return {
    rig,
    leftArm,
    rightArm,
    action: 'idle',
    actionStarted: 0,
    combo: 0,
    weapon: null,
    weaponBase: null,
    ads: 0,
    bob: 0,
    move: 0,
    swayX: 0,
    swayY: 0,
    twoHanded: false,
    lastShot: 0,
    shotCount: 0,
    spin: 0,
    lastNow: performance.now(),
    setWeapon(mesh, preset = 'item') {
      const presets = {
        gun: { scale: 1.45, pos: [0.14, -0.17, -0.5], rot: [0.04, -0.38, 0.05], twoHanded: true },
        melee: { scale: 0.95, pos: [0.05, -0.16, -0.55], rot: [0.42, -0.2, 0.12], twoHanded: false },
        item: { scale: 1.3, pos: [0.04, -0.2, -0.55], rot: [0.12, 0, 0], twoHanded: false },
      };
      const config = presets[preset] ?? presets.item;
      if (this.weapon) rightArm.remove(this.weapon);
      this.weapon = mesh;
      if (mesh) {
        mesh.scale.setScalar(config.scale);
        mesh.position.set(...config.pos);
        mesh.rotation.set(...config.rot);
        this.weaponBase = {
          pos: config.pos.slice(),
          rot: config.rot.slice(),
        };
        this.twoHanded = Boolean(config.twoHanded);
        rightArm.add(mesh);
      }
    },
    play(name, now = performance.now()) {
      if (name === 'attack') this.combo += 1;
      if (name === 'shoot') {
        this.lastShot = now;
        this.shotCount += 1;
      }
      this.action = name;
      this.actionStarted = now;
    },
    update(now = performance.now()) {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastNow) / 1000));
      this.lastNow = now;
      const elapsed = (now - this.actionStarted) / 1000;
      const fadeDurations = { block: 0.16, shoot: 0.16, equip: 0.35, attack: 0.3, land: 0.28 };
      const fade = Math.max(0, 1 - elapsed / (fadeDurations[this.action] ?? 0.3));
      const shootK = this.action === 'shoot' && fade > 0
        ? Math.sin(Math.min(1, elapsed / 0.12) * Math.PI) : 0;

      this.leftArm.rotation.set(0, 0, 0);
      this.rightArm.rotation.set(0, 0, 0);
      this.leftArm.position.set(-ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);
      this.rightArm.position.set(ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);

      let reloadTilt = 0;
      let magDrop = 0;
      let slidePull = 0;
      let twoHandLerp = 1;

      if (this.action === 'attack' && fade > 0) {
        const hook = this.combo % 2 === 0;
        const swing = Math.sin(Math.min(1, elapsed / 0.3) * Math.PI) * fade;
        this.rightArm.position.z -= swing * 0.44;
        this.rightArm.rotation.y = (hook ? -0.9 : 0.2) * swing;
        this.rightArm.rotation.x = -0.32 * swing;
        this.rightArm.rotation.z = (hook ? -1.1 : 0.4) * swing;
        this.leftArm.rotation.x = -0.5 * swing;
        this.leftArm.position.z -= 0.14 * swing;
      } else if (this.action === 'block' && fade > 0) {
        this.leftArm.position.set(-0.2, -0.18, -0.62);
        this.rightArm.position.set(0.2, -0.18, -0.62);
        this.leftArm.rotation.x = -0.45;
        this.rightArm.rotation.x = -0.45;
      } else if (this.action === 'shoot' && fade > 0) {
        this.rightArm.position.z += 0.14 * shootK;
        this.rightArm.rotation.x -= 0.42 * shootK;
        this.leftArm.position.z += 0.08 * shootK;
        this.leftArm.rotation.x -= 0.22 * shootK;
      } else if (this.action === 'equip' && fade > 0) {
        const drop = Math.max(0, 1 - elapsed / 0.32);
        this.rightArm.position.y -= 0.3 * drop;
        this.rightArm.rotation.x += 0.95 * drop;
        this.leftArm.rotation.x += 0.35 * drop;
      } else if (this.action === 'land' && fade > 0) {
        const impact = Math.sin(Math.min(1, elapsed / 0.28) * Math.PI) * fade;
        this.rightArm.position.y -= 0.16 * impact;
        this.leftArm.position.y -= 0.16 * impact;
        this.rightArm.rotation.x += 0.5 * impact;
        this.leftArm.rotation.x += 0.5 * impact;
      } else if (this.action === 'reload') {
        const tilt = smooth(0, 0.35, elapsed) - smooth(1.15, 1.4, elapsed);
        reloadTilt = tilt * 0.55;
        this.rightArm.position.y -= 0.06 * tilt;
        this.rightArm.rotation.z = 0.32 * tilt;
        this.rightArm.rotation.x = 0.18 * tilt;
        const outK = smooth(0.35, 0.7, elapsed) * (1 - smooth(0.75, 1.05, elapsed));
        magDrop = outK;
        const inK = smooth(0.75, 1.05, elapsed);
        const boltK = smooth(1.05, 1.2, elapsed) * (1 - smooth(1.25, 1.38, elapsed));
        slidePull = boltK;
        twoHandLerp = 1 - smooth(0.35, 0.55, elapsed) + smooth(0.9, 1.1, elapsed);
        const leftDrop = smooth(0.3, 0.5, elapsed) * (1 - smooth(0.8, 1.0, elapsed));
        this.leftArm.position.set(
          -ARM_HOME.x - 0.06 * leftDrop,
          ARM_HOME.y - 0.3 * leftDrop - 0.12 * (1 - smooth(1.05, 1.25, elapsed)) * smooth(1.0, 1.1, elapsed),
          ARM_HOME.z - 0.1 * leftDrop,
        );
        this.leftArm.rotation.x = -0.9 * leftDrop + 0.5 * boltK;
        if (elapsed > 1.38) this.action = 'idle';
      } else if (this.action !== 'idle') {
        this.action = 'idle';
      }

      if (twoHandLerp >= 1 && this.twoHanded && this.action !== 'block') {
        this.leftArm.position.set(ARM_LEFT_TWOH.x, ARM_LEFT_TWOH.y, ARM_LEFT_TWOH.z);
        this.leftArm.rotation.x = 0.1;
      }

      const ads = this.ads ?? 0;
      const adsEase = ads * (1 - magDrop * 0.9);
      if (adsEase > 0.001) {
        this.rightArm.position.x += (0.1 - this.rightArm.position.x) * adsEase;
        this.rightArm.position.y += 0.12 * adsEase;
        this.rightArm.position.z += 0.08 * adsEase;
        this.leftArm.position.x += (ARM_LEFT_TWOH.x - 0.1 - this.leftArm.position.x) * adsEase * (this.twoHanded ? 1 : 0);
        this.leftArm.position.y += 0.12 * adsEase;
        this.leftArm.position.z += 0.08 * adsEase;
      }

      const move = Math.min(this.move ?? 0, 1.6);
      const walkAmp = Math.min(1, move);
      const walkPhase = now / (move > 1.2 ? 105 : 165);
      if (walkAmp > 0.01) {
        const step = Math.sin(walkPhase) * 0.05 * walkAmp;
        this.leftArm.position.z += step;
        this.rightArm.position.z -= step;
        this.leftArm.position.y += Math.abs(Math.cos(walkPhase)) * 0.02 * walkAmp;
        this.rightArm.position.y += Math.abs(Math.sin(walkPhase)) * 0.02 * walkAmp;
        this.leftArm.position.x += Math.sin(walkPhase) * 0.045 * walkAmp;
      }
      this.leftArm.position.y += Math.sin(now / 900) * 0.006;
      this.rightArm.position.y += Math.sin(now / 900 + 0.8) * 0.006;
      const bob = this.bob ?? 0;
      this.rig.rotation.z = bob > 0 ? Math.sin(now / 190) * 0.012 * bob : 0;
      if (bob > 0) {
        this.leftArm.position.y += Math.sin(now / 95) * 0.03 * bob;
        this.rightArm.position.y += Math.sin(now / 95 + 1.7) * 0.03 * bob;
      }
      this.rig.rotation.x = -this.swayY * 0.0016;
      this.rig.rotation.y = -this.swayX * 0.0016;

      if (this.weapon && this.weaponBase) {
        const base = this.weaponBase;
        const recoilZ = shootK * 0.09;
        const jitter = (this.action === 'reload' && magDrop > 0.3 && magDrop < 0.95)
          ? Math.sin(now / 24) * 0.006 : 0;
        this.weapon.position.x = base.pos[0] + (0.02 - base.pos[0]) * ads - this.swayX * 0.0004;
        this.weapon.position.y = base.pos[1] + (0.09 - base.pos[1]) * ads + Math.sin(now / 620) * 0.004;
        this.weapon.position.z = base.pos[2] + recoilZ
          + Math.sin(walkPhase + Math.PI) * 0.025 * walkAmp + jitter;
        this.weapon.rotation.x = base.rot[0] + reloadTilt - shootK * 0.16 + this.swayY * 0.0008;
        this.weapon.rotation.y = base.rot[1] * (1 - ads) + this.swayX * 0.0008;
        this.weapon.rotation.z = base.rot[2] + 0.3 * (this.action === 'reload' ? reloadTilt / 0.55 : 0) * 0.5;
      }

      const weapon = this.weapon;
      if (weapon) {
        const parts = weapon.userData;
        if (parts.magazine && parts.magazineHome) {
          parts.magazine.position.y = parts.magazineHome.y - magDrop * 0.5;
          parts.magazine.position.z = parts.magazineHome.z + magDrop * 0.12;
          parts.magazine.visible = magDrop < 0.92;
        }
        if (parts.slide && parts.slideHome) {
          parts.slide.position.z = parts.slideHome.z + Math.max(shootK * 0.05, slidePull * 0.06);
        }
        if (parts.bolt && parts.boltHome) {
          parts.bolt.position.z = parts.boltHome.z + slidePull * 0.07;
        }
        if (parts.drum) {
          parts.drum.rotation.z = this.shotCount * 1.05 + slidePull * 1.2;
        }
        if (parts.barrels) {
          const spinning = now - this.lastShot < 200 ? 14 : 2;
          this.spin += (spinning - this.spin) * Math.min(1, dt * 6);
          parts.barrels.rotation.z += this.spin * dt;
        }
        if (parts.flash && this.action !== 'shoot') {
          parts.flash.visible = now - this.lastShot < 60;
        }
      }
    },
  };
}
