import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const ARM_HOME = { x: 0.34, y: -0.3, z: -0.18 };
const FIST_REACH = 0.6;

function gripWorldOffset(offset, scale, rotation) {
  return new THREE.Vector3(...offset)
    .multiplyScalar(scale)
    .applyEuler(new THREE.Euler(rotation[0], rotation[1], rotation[2]));
}

const ITEM_GRIPS = {
  grenade: { grip: [0, -0.08, 0.02], rot: [0.12, 0, 0] },
  bomb: { grip: [0, -0.08, 0.02], rot: [0.12, 0, 0] },
  molotov: { grip: [0, -0.04, 0.02], rot: [0.2, 0, 0] },
  c4: { grip: [0, -0.02, 0.02], rot: [0.35, 0, 0] },
  medkit: { grip: [0, -0.02, 0.02], rot: [0.35, 0, 0] },
  bandage: { grip: [0, -0.03, 0.02], rot: [0.12, 0, 0] },
};

const FORWARD = new THREE.Vector3(0, 0, -1);
const LEFT_SHOULDER = { x: -ARM_HOME.x - 0.08, y: ARM_HOME.y - 0.1, z: ARM_HOME.z };
const LEFT_ROLL = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -0.55);

function leftGripInRig(state) {
  const weapon = state.weapon;
  if (!weapon || !state.twoHanded || !state.weaponBase) return null;
  const local = state.foregripLocal
    ? state.foregripLocal.clone().applyEuler(weapon.rotation).add(weapon.position)
    : new THREE.Vector3(state.leftHandHome.x, state.leftHandHome.y, state.leftHandHome.z);
  state.rightArm.updateWorldMatrix(true, false);
  return state.rig.worldToLocal(state.rightArm.localToWorld(local));
}

function anchorLeftArmIK(state, target) {
  const shoulder = new THREE.Vector3(LEFT_SHOULDER.x, LEFT_SHOULDER.y, LEFT_SHOULDER.z);
  const dir = target.clone().sub(shoulder);
  const dist = Math.max(0.3, dir.length());
  state.leftArm.position.copy(shoulder);
  state.leftArm.quaternion.setFromUnitVectors(FORWARD, dir.normalize());
  state.leftArm.quaternion.multiply(LEFT_ROLL);
  const forearm = state.leftArm.userData.forearm;
  if (forearm) forearm.scale.z = THREE.MathUtils.clamp(dist / FIST_REACH, 1, 3);
  const fist = state.leftArm.userData.fist;
  if (fist) fist.position.z = -dist;
}

function part(geo, material) {
  return new THREE.Mesh(geo, material);
}

function toColor(value, fallback) {
  if (typeof value === 'number' && Number.isFinite(value)) return new THREE.Color(value);
  if (typeof value === 'string') {
    const hex = value.trim().replace('#', '');
    if (/^[0-9a-f]{6}$/i.test(hex) || /^[0-9a-f]{3}$/i.test(hex)) return new THREE.Color(`#${hex}`);
  }
  return new THREE.Color(fallback);
}

function makeDetailedArm(sleeveColor, mirror = false) {
  const limb = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xe7b899, roughness: 0.72 });
  const cloth = new THREE.MeshStandardMaterial({ color: sleeveColor, roughness: 0.78 });
  const clothDark = new THREE.MeshStandardMaterial({ color: 0x24457a, roughness: 0.7 });
  const glove = new THREE.MeshStandardMaterial({ color: 0xe7b899, roughness: 0.68 });
  const wrapWhite = new THREE.MeshStandardMaterial({ color: 0xf2ede0, roughness: 0.9 });
  const stripeRed = new THREE.MeshStandardMaterial({ color: 0xc03a2b, roughness: 0.6 });
  const stripeBlue = new THREE.MeshStandardMaterial({ color: 0x2f6fc4, roughness: 0.6 });
  const side = mirror ? -1 : 1;

  const forearmGroup = new THREE.Group();
  const sleeve = part(new RoundedBoxGeometry(0.2, 0.2, 0.3, 3, 0.07), cloth);
  sleeve.rotation.x = Math.PI / 2;
  sleeve.position.z = -0.16;
  forearmGroup.add(sleeve);
  const shoulderPad = part(new RoundedBoxGeometry(0.22, 0.19, 0.12, 3, 0.06), cloth);
  shoulderPad.rotation.x = Math.PI / 2;
  shoulderPad.position.z = -0.02;
  forearmGroup.add(shoulderPad);
  const cuff = part(new RoundedBoxGeometry(0.21, 0.21, 0.055, 3, 0.05), clothDark);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.z = -0.34;
  forearmGroup.add(cuff);

  const forearm = part(new RoundedBoxGeometry(0.16, 0.16, 0.2, 3, 0.055), skin);
  forearm.rotation.x = Math.PI / 2;
  forearm.position.z = -0.44;
  forearmGroup.add(forearm);

  const wristband = part(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 14), wrapWhite);
  wristband.rotation.x = Math.PI / 2;
  wristband.position.z = -0.53;
  forearmGroup.add(wristband);
  const stripe1 = part(new THREE.CylinderGeometry(0.077, 0.077, 0.016, 14), stripeRed);
  stripe1.rotation.x = Math.PI / 2;
  stripe1.position.z = -0.508;
  forearmGroup.add(stripe1);
  const stripe2 = part(new THREE.CylinderGeometry(0.077, 0.077, 0.016, 14), stripeBlue);
  stripe2.rotation.x = Math.PI / 2;
  stripe2.position.z = -0.552;
  forearmGroup.add(stripe2);
  limb.add(forearmGroup);

  const fistGroup = new THREE.Group();
  fistGroup.position.set(0, 0, -0.6);
  const fist = part(new RoundedBoxGeometry(0.17, 0.15, 0.19, 3, 0.055), glove);
  fistGroup.add(fist);
  for (let knuckle = 0; knuckle < 4; knuckle += 1) {
    const bump = part(new THREE.SphereGeometry(0.022, 10, 8), glove);
    bump.position.set((-0.046 + knuckle * 0.03) * (mirror ? -1 : 1), 0.05, -0.06);
    fistGroup.add(bump);
  }
  const thumb = new THREE.Group();
  thumb.position.set(side * 0.078, 0.004, -0.03);
  const thumbCapsule = part(new THREE.CapsuleGeometry(0.028, 0.05, 6, 10), glove);
  thumbCapsule.rotation.x = Math.PI / 2;
  thumbCapsule.rotation.z = side * 0.55;
  thumb.add(thumbCapsule);
  const thumbTip = part(new THREE.SphereGeometry(0.028, 10, 8), glove);
  thumbTip.position.set(side * 0.02, 0, -0.054);
  thumb.add(thumbTip);
  fistGroup.add(thumb);
  limb.add(fistGroup);

  limb.userData.forearm = forearmGroup;
  limb.userData.fist = fistGroup;
  limb.userData.thumb = thumb;
  limb.userData.mirror = mirror;
  limb.userData.materials = { skin, cloth, clothDark, glove };
  return limb;
}

function smooth(edge0, edge1, value) {
  const t = THREE.MathUtils.clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function curlHand(limb, amount) {
  const fist = limb.userData.fist;
  if (fist) fist.scale.setScalar(1 - amount * 0.08);
  const thumb = limb.userData.thumb;
  if (thumb) thumb.rotation.x = -amount * 0.3;
}

export function createFirstPersonRig(camera, palette = null) {
  const rig = new THREE.Group();
  const leftArm = makeDetailedArm(0x315d9c, true);
  const rightArm = makeDetailedArm(0x315d9c, false);
  leftArm.position.set(-ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);
  rightArm.position.set(ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);
  rig.add(leftArm, rightArm);
  camera.add(rig);

  const setPalette = (appearance) => {
    const skinColor = toColor(appearance?.skinColor ?? appearance?.skin, 0xe7b899);
    const sleeveColor = toColor(appearance?.sleeveColor ?? appearance?.shirtColor ?? appearance?.sleeve, 0x315d9c);
    const gloveColor = appearance?.gloveColor != null
      ? toColor(appearance.gloveColor, 0xe7b899)
      : skinColor.clone();
    const darkColor = sleeveColor.clone().multiplyScalar(0.62);
    const armScale = THREE.MathUtils.clamp(Number(appearance?.armScale) || 1, 0.8, 1.3);
    for (const arm of [leftArm, rightArm]) {
      const mats = arm.userData.materials;
      if (!mats) continue;
      mats.skin.color.copy(skinColor);
      mats.cloth.color.copy(sleeveColor);
      mats.clothDark.color.copy(darkColor);
      mats.glove.color.copy(gloveColor);
      const forearm = arm.userData.forearm;
      if (forearm) {
        forearm.scale.x = armScale;
        forearm.scale.y = armScale;
      }
      const fist = arm.userData.fist;
      if (fist) {
        fist.scale.x = armScale;
        fist.scale.y = armScale;
      }
    }
  };
  if (palette) setPalette(palette);

  return {
    rig,
    leftArm,
    rightArm,
    setPalette,
    action: 'idle',
    actionStarted: 0,
    combo: 0,
    weapon: null,
    weaponBase: null,
    ads: 0,
    bob: 0,
    move: 0,
    crouch: 0,
    air: 0,
    dashLean: 0,
    swayX: 0,
    swayY: 0,
    twoHanded: false,
    presetName: 'item',
    hideLeftPreset: false,
    dualParts: null,
    leftAnchorRot: null,
    reloadHand: 0,
    leftHandHome: { x: -ARM_HOME.x, y: ARM_HOME.y, z: ARM_HOME.z },
    lastShot: 0,
    shotCount: 0,
    spin: 0,
    lastNow: performance.now(),
    setWeapon(mesh, preset = 'item') {
      const presets = {
        gun1h: { scale: 1.81, grip: [0, -0.07, 0.05], rot: [0.04, 0.08, 0.05], twoHanded: false },
        gun2h: { scale: 1.6, grip: [0, -0.08, 0.12], foregrip: [0, -0.01, -0.36], rot: [0.04, 0.08, 0.05], leftRot: [0.14, -0.55, -0.28], twoHanded: true },
        duals: { scale: 1.81, grip: [0.06, -0.07, 0.045], foregrip: [-0.06, -0.07, 0.045], rot: [0.04, 0.05, 0.05], twoHanded: true },
        melee: { scale: 1.19, grip: [0, -0.06, 0.18], rot: [0.42, -0.2, 0.12], twoHanded: false },
        melee2h: { scale: 1.19, grip: [0, -0.11, 0.1], foregrip: [0, -0.13, 0.3], rot: [0.35, -0.3, 0.1], twoHanded: true },
        chair: { scale: 1.0, grip: [0.17, 0.02, 0.06], foregrip: [-0.17, 0.02, 0.06], rot: [0.12, -0.22, 0.04], twoHanded: true },
        item: { scale: 1.63, grip: [0, -0.08, 0.02], rot: [0.12, 0, 0], twoHanded: false },
      };
      const base = presets[preset] ?? presets.item;
      const config = { ...base };
      if (mesh && mesh.userData.barrels) {
        config.grip = [0, 0.08, 0.24];
        config.foregrip = [0, 0.14, 0.08];
      }
      if (this.weapon) rightArm.remove(this.weapon);
      this.weapon = mesh;
      this.presetName = preset;
      this.twoHanded = Boolean(config.twoHanded) && Boolean(mesh);
      this.dualParts = null;
      this.hideLeftPreset = Boolean(mesh) && (preset === 'gun1h' || preset === 'melee' || preset === 'item');
      if (mesh && mesh.userData.itemId && ITEM_GRIPS[mesh.userData.itemId]) {
        const gripOverride = ITEM_GRIPS[mesh.userData.itemId];
        config.grip = gripOverride.grip;
        config.rot = gripOverride.rot;
      }
      this.leftAnchorRot = config.leftRot
        ? new THREE.Euler(...config.leftRot)
        : new THREE.Euler(0.12, -0.5, 0.15);
      if (mesh) {
        mesh.scale.setScalar(config.scale);
        const gripOffset = gripWorldOffset(config.grip, config.scale, config.rot);
        const pos = [
          ARM_HOME.x - gripOffset.x,
          ARM_HOME.y - gripOffset.y,
          ARM_HOME.z - FIST_REACH - gripOffset.z,
        ];
        mesh.position.set(...pos);
        mesh.rotation.set(...config.rot);
        this.weaponBase = {
          pos,
          rot: config.rot.slice(),
        };
        if (config.foregrip) {
          const foregripOffset = gripWorldOffset(config.foregrip, config.scale, config.rot);
          this.leftHandHome = {
            x: pos[0] + foregripOffset.x,
            y: pos[1] + foregripOffset.y,
            z: pos[2] + foregripOffset.z,
          };
          this.foregripLocal = new THREE.Vector3(...config.foregrip).multiplyScalar(config.scale);
        } else {
          this.leftHandHome = { x: -ARM_HOME.x, y: ARM_HOME.y, z: ARM_HOME.z };
          this.foregripLocal = null;
        }
        rightArm.add(mesh);
        if (preset === 'duals') {
          this.dualParts = mesh.children.map(child => ({
            slide: child.userData.slide ?? null,
            slideHome: child.userData.slideHome ?? null,
            magazine: child.userData.magazine ?? null,
            magazineHome: child.userData.magazineHome ?? null,
          }));
        }
      }
    },
    play(name, now = performance.now()) {
      if (name === 'attack') this.combo += 1;
      if (name === 'reload') this.reloadHand = (this.reloadHand ?? 0) + 1;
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
      const STEP = 1000 / 40;
      if (this.stepClock === undefined) {
        this.stepClock = now - STEP;
        this.stepAccum = STEP;
      }
      this.stepAccum = Math.min(this.stepAccum + dt * 1000, STEP * 3);
      while (this.stepAccum >= STEP) {
        this.stepAccum -= STEP;
        this.stepClock += STEP;
      }
      const animNow = this.stepClock;
      const elapsed = Math.max(0, (animNow - this.actionStarted) / 1000);
      const fadeDurations = { block: 0.16, shoot: 0.16, equip: 0.35, attack: 0.3, land: 0.28, throw: 0.5, heal: 1.05, detonate: 0.4, inspect: 0.4, celebrate: 0.35 };
      const rawFade = Math.max(0, 1 - elapsed / (fadeDurations[this.action] ?? 0.3));
      const rawKick = this.action === 'shoot' && rawFade > 0
        ? Math.sin(Math.min(1, elapsed / 0.12) * Math.PI) : 0;
      const blend = Math.min(1, dt * 40);
      this.smoothFade = (this.smoothFade ?? 0) + (rawFade - (this.smoothFade ?? 0)) * blend;
      this.smoothKick = (this.smoothKick ?? 0) + (rawKick - (this.smoothKick ?? 0)) * blend;
      const fade = this.smoothFade;
      const shootK = this.smoothKick;

      this.leftArm.rotation.set(0, 0, 0);
      this.rightArm.rotation.set(0, 0, 0);
      this.leftArm.position.set(-ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);
      this.rightArm.position.set(ARM_HOME.x, ARM_HOME.y, ARM_HOME.z);
      for (const arm of [this.leftArm, this.rightArm]) {
        if (arm.userData.fist) {
          arm.userData.fist.rotation.z = 0;
          arm.userData.fist.position.z = -FIST_REACH;
        }
        if (arm.userData.forearm) arm.userData.forearm.scale.set(1, 1, 1);
      }

      let reloadTilt = 0;
      let magDrop = 0;
      let slidePull = 0;
      let twoHandLerp = 1;
      let leftDrop = 0;
      let boltK = 0;
      const ads = this.ads ?? 0;
      const move = Math.min(this.move ?? 0, 1.6);
      const crouchK = this.crouch ?? 0;
      const walkAmp = Math.min(1, move) * (1 - 0.4 * crouchK);
      const cadenceTarget = move > 1.2 ? 105 : (crouchK > 0.5 ? 220 : 165);
      this.cadence = (this.cadence ?? 165) + (cadenceTarget - (this.cadence ?? 165)) * blend;
      const walkPhase = animNow / this.cadence;
      if (this.action === 'reload') {
        const tilt = smooth(0, 0.35, elapsed) - smooth(1.15, 1.4, elapsed);
        reloadTilt = tilt * 0.55;
        magDrop = smooth(0.35, 0.7, elapsed) * (1 - smooth(0.75, 1.05, elapsed));
        boltK = smooth(1.05, 1.2, elapsed) * (1 - smooth(1.25, 1.38, elapsed));
        slidePull = boltK;
        twoHandLerp = 1 - smooth(0.35, 0.55, elapsed) + smooth(0.9, 1.1, elapsed);
        leftDrop = smooth(0.3, 0.5, elapsed) * (1 - smooth(0.8, 1.0, elapsed));
      }

      this.leftArm.visible = !this.hideLeftPreset
        || (this.action === 'reload' && leftDrop > 0.02)
        || this.action === 'heal';

      const dualRoll = (this.action === 'reload' && this.dualParts)
        ? (this.reloadHand % 2 === 0 ? -1 : 1) * 0.22 * (reloadTilt / 0.55) : 0;

      if (this.weapon && this.weaponBase) {
        const base = this.weaponBase;
        const recoilZ = shootK * 0.007;
        const jitter = (this.action === 'reload' && magDrop > 0.3 && magDrop < 0.95)
          ? Math.sin(animNow / 24) * 0.006 : 0;
        this.weapon.position.x = base.pos[0] + (0.02 - base.pos[0]) * ads - this.swayX * 0.0004;
        this.weapon.position.y = base.pos[1] + (0.09 - base.pos[1]) * ads + Math.sin(animNow / 620) * 0.004;
        this.weapon.position.z = base.pos[2] + recoilZ
          + Math.sin(walkPhase + Math.PI) * 0.025 * walkAmp + jitter;
        this.weapon.rotation.x = base.rot[0] + reloadTilt - shootK * 0.012 + this.swayY * 0.0008;
        this.weapon.rotation.y = base.rot[1] * (1 - ads) + this.swayX * 0.0008;
        this.weapon.rotation.z = base.rot[2] + 0.3 * (this.action === 'reload' ? reloadTilt / 0.55 : 0) * 0.5 + dualRoll;
        this.weapon.visible = !(this.action === 'throw' && elapsed >= 0.22);
      }


      if (this.action === 'attack' && fade > 0) {
        const hook = this.combo % 2 === 0;
        const swing = Math.sin(Math.min(1, elapsed / 0.3) * Math.PI) * fade;
        if (this.twoHanded && this.weapon) {
          const diagonal = swing;
          this.rightArm.position.z -= diagonal * 0.5;
          this.rightArm.position.y += diagonal * 0.12;
          this.rightArm.rotation.x = -0.85 * diagonal;
          this.rightArm.rotation.z = -1.15 * diagonal;
          const lbA = this.leftArm.position;
          this.leftArm.position.set(lbA.x, lbA.y + diagonal * 0.1, lbA.z - diagonal * 0.42);
          this.leftArm.rotation.set(-0.75 * diagonal, 0, 0.85 * diagonal);
          curlHand(this.rightArm, 0.9);
          curlHand(this.leftArm, 0.9);
        } else {
          this.rightArm.position.z -= swing * 0.44;
          this.rightArm.rotation.y = (hook ? -0.9 : 0.2) * swing;
          this.rightArm.rotation.x = -0.32 * swing;
          this.rightArm.rotation.z = (hook ? -1.1 : 0.4) * swing;
          this.leftArm.rotation.x = -0.5 * swing;
          this.leftArm.position.z -= 0.14 * swing;
        }
      } else if (this.action === 'block' && fade > 0) {
        this.leftArm.position.set(-0.2, -0.18, -0.62);
        this.rightArm.position.set(0.2, -0.18, -0.62);
        this.leftArm.rotation.x = -0.45;
        this.rightArm.rotation.x = -0.45;
      } else if (this.action === 'shoot' && fade > 0) {
        this.rightArm.position.z += 0.011 * shootK;
        this.rightArm.rotation.x -= 0.032 * shootK;
        this.leftArm.position.z += 0.006 * shootK;
        this.leftArm.rotation.x -= 0.017 * shootK;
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
        const tilt = reloadTilt / 0.55;
        this.rightArm.position.y -= 0.06 * tilt;
        this.rightArm.rotation.z = 0.32 * tilt;
        this.rightArm.rotation.x = 0.18 * tilt;
        const lbR = this.leftArm.position;
        this.leftArm.position.set(
          lbR.x - 0.06 * leftDrop,
          lbR.y - 0.3 * leftDrop - 0.12 * (1 - smooth(1.05, 1.25, elapsed)) * smooth(1.0, 1.1, elapsed),
          lbR.z - 0.1 * leftDrop,
        );
        this.leftArm.rotation.set(-0.9 * leftDrop + 0.5 * boltK, 0, 0);
        if (elapsed > 1.38) this.action = 'idle';
      } else if (this.action === 'throw' && fade > 0) {
        const wind = smooth(0, 0.22, elapsed) * (1 - smooth(0.22, 0.34, elapsed));
        const push = smooth(0.24, 0.42, elapsed);
        this.rightArm.position.z += wind * 0.28 - push * 0.6;
        this.rightArm.position.y += wind * 0.16 - push * 0.06;
        this.rightArm.rotation.x = 0.55 * wind - 0.75 * push;
        this.rightArm.rotation.z = -0.35 * wind;
      } else if (this.action === 'detonate' && fade > 0) {
        const press = Math.sin(Math.min(1, elapsed / 0.32) * Math.PI);
        this.rightArm.position.z -= 0.16 * press;
        this.rightArm.position.y -= 0.04 * press;
        this.rightArm.rotation.x = -0.5 * press;
      } else if (this.action === 'heal' && fade > 0) {
        const lift = smooth(0, 0.3, elapsed) * (1 - smooth(0.78, 1.02, elapsed));
        this.rightArm.position.set(0.3 - 0.18 * lift, -0.3 + 0.1 * lift, -0.18 - 0.3 * lift);
        this.leftArm.position.set(-0.34 + 0.18 * lift, -0.3 + 0.08 * lift, -0.18 - 0.32 * lift);
        this.rightArm.rotation.x = -0.5 * lift;
        this.leftArm.rotation.x = -0.55 * lift;
        this.leftArm.rotation.z = 0.3 * lift;
      } else if (this.action === 'emote') {
        const wave = Math.sin(elapsed * 13);
        const settle = 1 - smooth(1.55, 1.8, elapsed);
        this.rightArm.position.y += 0.16 * settle;
        this.rightArm.position.z += 0.06 * settle;
        this.rightArm.rotation.z = (-1.15 + wave * 0.5) * settle;
        this.leftArm.rotation.z = 0.4 * settle;
        if (this.weapon) this.weapon.rotation.x += 0.55 * settle;
        if (elapsed > 1.8) this.action = 'idle';
      } else if (this.action === 'inspect') {
        const hold = smooth(0.08, 0.4, elapsed) * (1 - smooth(1.7, 2.05, elapsed));
        if (this.weapon && this.weaponBase) {
          this.weapon.rotation.y = this.weaponBase.rot[1] + 0.95 * hold;
          this.weapon.rotation.z = this.weaponBase.rot[2] - 0.55 * hold;
          this.weapon.rotation.x = this.weaponBase.rot[0] + 0.3 * hold;
          this.weapon.position.x = this.weaponBase.pos[0] - 0.14 * hold;
          this.weapon.position.z = this.weaponBase.pos[2] + 0.12 * hold;
        }
        this.rightArm.rotation.z = -0.45 * hold;
        this.leftArm.rotation.z = 0.35 * hold;
        if (elapsed > 2.1) this.action = 'idle';
      } else if (this.action === 'celebrate') {
        const lift = smooth(0, 0.25, elapsed) * (1 - smooth(1.1, 1.45, elapsed));
        const pump = Math.sin(elapsed * 14) * 0.07 * lift;
        this.rightArm.position.y += 0.32 * lift + pump;
        this.rightArm.position.z += 0.1 * lift;
        this.rightArm.rotation.z = -0.95 * lift;
        this.rightArm.rotation.x = -0.4 * lift;
        this.leftArm.position.y += 0.1 * lift;
        this.leftArm.rotation.z = -0.35 * lift;
        if (elapsed > 1.5) this.action = 'idle';
      } else if (this.action !== 'idle') {
        this.action = 'idle';
      }

      const holdFree = !['block', 'reload', 'attack', 'throw', 'heal', 'detonate', 'inspect', 'celebrate'].includes(this.action);
      if (this.weapon && !this.twoHanded && holdFree) {
        this.leftArm.position.set(-0.42, -0.6, -0.28);
        this.leftArm.rotation.set(0.4, 0.15, -0.1);
        curlHand(this.leftArm, 0.5);
      }
      if (!this.weapon && this.action === 'idle') {
        this.rightArm.position.set(0.3, -0.58, -0.2);
        this.leftArm.position.set(-0.3, -0.58, -0.2);
        this.rightArm.rotation.x = 0.9;
        this.leftArm.rotation.x = 0.9;
        this.rightArm.rotation.z = -0.15;
        this.leftArm.rotation.z = 0.15;
      }

      if ((this.dashLean ?? 0) !== 0) {
        const lean = this.dashLean;
        this.rig.rotation.z += -lean * 0.09;
        this.rightArm.rotation.z -= 0.3 * lean;
        this.leftArm.rotation.z -= 0.3 * lean;
        this.rightArm.position.x += 0.05 * lean;
        this.dashLean = Math.abs(lean) < 0.01 ? 0 : lean * Math.max(0, 1 - dt * 5);
      }
      const airK = this.air ?? 0;
      if (airK > 0.01) {
        this.leftArm.position.y += 0.12 * airK;
        this.rightArm.position.y += 0.08 * airK;
        this.leftArm.rotation.x -= 0.55 * airK;
        this.rightArm.rotation.x -= 0.35 * airK;
      }
      if (crouchK > 0.01) {
        this.rig.position.y = -0.16 * crouchK;
        this.rightArm.position.y -= 0.05 * crouchK;
        this.leftArm.position.y -= 0.05 * crouchK;
      }

      const adsEase = ads * (1 - magDrop * 0.9);
      if (adsEase > 0.001) {
        this.rightArm.position.x += (0.1 - this.rightArm.position.x) * adsEase;
        this.rightArm.position.y += 0.12 * adsEase;
        this.rightArm.position.z += 0.08 * adsEase;
      }

      if (walkAmp > 0.01) {
        const step = Math.sin(walkPhase) * 0.05 * walkAmp;
        this.leftArm.position.z += step;
        this.rightArm.position.z -= step;
        this.leftArm.position.y += Math.abs(Math.cos(walkPhase)) * 0.02 * walkAmp;
        this.rightArm.position.y += Math.abs(Math.sin(walkPhase)) * 0.02 * walkAmp;
        this.leftArm.position.x += Math.sin(walkPhase) * 0.045 * walkAmp;
      }
      this.leftArm.position.y += Math.sin(animNow / 900) * 0.006;
      this.rightArm.position.y += Math.sin(animNow / 900 + 0.8) * 0.006;
      const bob = this.bob ?? 0;
      this.rig.rotation.z = bob > 0 ? Math.sin(animNow / 190) * 0.012 * bob : 0;
      if (bob > 0) {
        this.leftArm.position.y += Math.sin(animNow / 95) * 0.03 * bob;
        this.rightArm.position.y += Math.sin(animNow / 95 + 1.7) * 0.03 * bob;
      }
      this.rig.rotation.x = -this.swayY * 0.0016;
      this.rig.rotation.y = -this.swayX * 0.0016;

      if (holdFree && twoHandLerp >= 1) {
        const gripTarget = leftGripInRig(this);
        if (gripTarget) anchorLeftArmIK(this, gripTarget);
      }

      if (this.action !== 'attack') {
        curlHand(this.rightArm, this.weapon ? 0.78 : 0.42);
        curlHand(this.leftArm, this.twoHanded && this.action !== 'block' ? 0.78 : 0.3);
      }

      const weapon = this.weapon;
      if (weapon) {
        const parts = weapon.userData;
        if (this.dualParts) {
          const activeIdx = this.action === 'reload' ? (this.reloadHand % 2 === 0 ? 1 : 0) : -1;
          this.dualParts.forEach((dual, i) => {
            const active = i === activeIdx;
            if (dual.magazine && dual.magazineHome) {
              dual.magazine.position.y = dual.magazineHome.y - (active ? magDrop * 0.5 : 0);
              dual.magazine.position.z = dual.magazineHome.z + (active ? magDrop * 0.12 : 0);
              dual.magazine.visible = !active || magDrop < 0.92;
            }
            if (dual.slide && dual.slideHome) {
              dual.slide.position.z = dual.slideHome.z
                + (active ? slidePull * 0.06 : i === 0 ? shootK * 0.05 : 0);
            }
          });
        } else {
          if (parts.magazine && parts.magazineHome) {
            parts.magazine.position.y = parts.magazineHome.y - magDrop * 0.5;
            parts.magazine.position.z = parts.magazineHome.z + magDrop * 0.12;
            parts.magazine.visible = magDrop < 0.92;
          }
          if (parts.slide && parts.slideHome) {
            parts.slide.position.z = parts.slideHome.z + Math.max(shootK * 0.05, slidePull * 0.06);
          }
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
