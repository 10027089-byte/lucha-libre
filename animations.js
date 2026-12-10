import * as THREE from 'three';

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

export function createFirstPersonRig(camera) {
  const rig = new THREE.Group();
  const leftArm = makeLimb(0x315d9c, 0.57, 0.105);
  const rightArm = makeLimb(0x315d9c, 0.57, 0.105);
  leftArm.position.set(-0.43, -0.42, -0.52);
  rightArm.position.set(0.43, -0.42, -0.52);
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
    setWeapon(mesh) {
      if (this.weapon) rightArm.remove(this.weapon);
      this.weapon = mesh;
      if (mesh) {
        mesh.scale.setScalar(0.62);
        mesh.position.set(0.05, -0.12, -0.71);
        mesh.rotation.x = 0.15;
        this.weaponBase = { x: 0.05, y: -0.12, z: -0.71 };
        rightArm.add(mesh);
      }
    },
    play(name, now = performance.now()) {
      if (name === 'attack') this.combo += 1;
      this.action = name;
      this.actionStarted = now;
    },
    update(now = performance.now()) {
      const elapsed = (now - this.actionStarted) / 1000;
      const fade = Math.max(0, 1 - elapsed / (this.action === 'block' ? 0.16 : 0.3));
      this.leftArm.rotation.set(0, 0, 0);
      this.rightArm.rotation.set(0, 0, 0);
      this.leftArm.position.set(-0.43, -0.42, -0.52);
      this.rightArm.position.set(0.43, -0.42, -0.52);

      if (this.action === 'attack' && fade > 0) {
        const hook = this.combo % 2 === 0;
        const swing = Math.sin(Math.min(1, elapsed / 0.3) * Math.PI) * fade;
        this.rightArm.position.z -= swing * 0.36;
        this.rightArm.rotation.y = (hook ? -0.6 : 0.12) * swing;
        this.rightArm.rotation.x = -0.18 * swing;
        if (hook) this.rightArm.rotation.z = -0.8 * swing;
        this.leftArm.rotation.x = -0.3 * swing;
      } else if (this.action === 'block' && fade > 0) {
        this.leftArm.position.set(-0.2, -0.18, -0.62);
        this.rightArm.position.set(0.2, -0.18, -0.62);
        this.leftArm.rotation.x = -0.45;
        this.rightArm.rotation.x = -0.45;
      } else if (this.action === 'reload') {
        const cycle = Math.min(elapsed / 0.7, 2);
        const swing = Math.sin((cycle % 1) * Math.PI);
        this.rightArm.position.y -= 0.18 * swing;
        this.rightArm.rotation.x = 0.75 * swing;
        this.leftArm.position.set(-0.26, -0.24, -0.58);
        this.leftArm.rotation.x = -0.95 * swing;
      } else {
        this.action = 'idle';
      }

      const ads = this.ads ?? 0;
      if (ads > 0.001) {
        this.rightArm.position.x += (0.14 - this.rightArm.position.x) * ads;
        this.rightArm.position.y += 0.1 * ads;
        this.leftArm.position.x += (-0.14 - this.leftArm.position.x) * ads;
        this.leftArm.position.y += 0.1 * ads;
      }
      if (this.weapon && this.weaponBase) {
        const base = this.weaponBase;
        this.weapon.position.x = base.x + (0 - base.x) * ads;
        this.weapon.position.y = base.y + (0.08 - base.y) * ads;
      }
      const bob = this.bob ?? 0;
      this.rig.rotation.z = bob > 0 ? Math.sin(now / 190) * 0.012 * bob : 0;
      if (bob > 0) {
        this.leftArm.position.y += Math.sin(now / 95) * 0.03 * bob;
        this.rightArm.position.y += Math.sin(now / 95 + 1.7) * 0.03 * bob;
      }
    },
  };
}