import * as THREE from 'three';

const FP_STEP = 1 / 40;

function mkMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.rough ?? 0.6,
    metalness: opts.metal ?? 0.1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 1,
  });
}

function buildHand(palette, side = 1) {
  const hand = new THREE.Group();
  const skin = mkMat(palette.skin, { rough: 0.55 });
  const fist = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), skin);
  fist.scale.set(1, 0.85, 1.05);
  hand.add(fist);
  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.045, 4, 8), skin);
  thumb.position.set(side * 0.045, 0.012, 0.01);
  thumb.rotation.z = side * 0.9;
  hand.add(thumb);
  for (let i = 0; i < 3; i++) {
    const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), skin);
    knuckle.position.set((i - 1) * 0.03, 0.035, -0.035);
    hand.add(knuckle);
  }
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.05, 12), mkMat(palette.sleeve ?? 0xc23b3b, { rough: 0.7 }));
  band.position.y = -0.06;
  hand.add(band);
  const stripe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.053, 0.012, 12), mkMat(palette.cuff ?? 0xf2f2f2, { rough: 0.7 }));
  stripe1.position.y = -0.05;
  hand.add(stripe1);
  const stripe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.053, 0.012, 12), mkMat(palette.sleeve ?? 0x315d9c, { rough: 0.7 }));
  stripe2.position.y = -0.072;
  hand.add(stripe2);
  hand.userData.skin = skin;
  hand.userData.band = band.material;
  hand.userData.stripe1 = stripe1.material;
  hand.userData.stripe2 = stripe2.material;
  return hand;
}

function buildLimb(palette) {
  const limb = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 1, 4, 10), mkMat(palette.sleeve, { rough: 0.75 }));
  limb.geometry.translate(0, 0.5, 0);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 12), mkMat(palette.cuff ?? 0xf2f2f2, { rough: 0.8 }));
  cuff.position.y = 1;
  limb.add(cuff);
  limb.userData.cuff = cuff.material;
  return limb;
}

export function createFirstPersonRig(camera, palette = null, hooks = {}) {
  const shirtColor = palette?.sleeveColor ?? palette?.shirtColor ?? null;
  const pal = {
    skin: '#' + (palette?.skinColor != null ? palette.skinColor.toString(16).padStart(6, '0') : 'e7b899'),
    sleeve: shirtColor != null ? '#' + shirtColor.toString(16).padStart(6, '0') : '315d9c',
    cuff: shirtColor != null ? '#' + new THREE.Color(shirtColor).lerp(new THREE.Color(0xffffff), 0.72).getHexString() : 'f2f2f2',
  };

  const rig = new THREE.Group();
  rig.name = 'fpRig';
  camera.add(rig);

  const shoulderR = new THREE.Vector3(0.26, -0.34, 0.08);
  const shoulderL = new THREE.Vector3(-0.26, -0.34, 0.08);

  const rightHand = buildHand(pal, 1);
  const leftHand = buildHand(pal, -1);
  rig.add(rightHand);
  rig.add(leftHand);

  const rightLimb = buildLimb(pal);
  const leftLimb = buildLimb(pal);
  rig.add(rightLimb);
  rig.add(leftLimb);

  const weaponRig = new THREE.Group();
  weaponRig.name = 'weaponRig';
  rig.add(weaponRig);

  const state = {
    moving: 0,
    sprinting: false,
    crouch: false,
    airborne: false,
    aiming: false,
    aimBlend: 0,
    dying: false,
    slotKind: 'melee',
    oneHanded: false,
    weapon: null,
    parts: {},
    swayX: 0,
    swayY: 0,
    bobT: 0,
    recoil: 0,
    spinSpeed: 0,
    airBlend: 0,
    landK: 0,
    action: null,
    actionStart: 0,
    actionDur: 0,
    leftForceVisible: false,
    slideTilt: 0,
  };

  const HIP_GUN = { pos: new THREE.Vector3(0.26, -0.3, -0.6), rot: new THREE.Euler(0.03, 0.16, -0.02) };
  const ADS_GUN = { pos: new THREE.Vector3(0, -0.125, -0.5), rot: new THREE.Euler(0, 0, 0) };
  const HIP_MELEE = { pos: new THREE.Vector3(0.24, -0.28, -0.5), rot: new THREE.Euler(0.15, -0.25, 0.1) };
  const HIP_ITEM = { pos: new THREE.Vector3(0.18, -0.26, -0.42), rot: new THREE.Euler(0.1, 0.15, 0) };

  let basePose = HIP_MELEE;
  let adsPose = ADS_GUN;

  function disposeWeapon() {
    if (!state.weapon) return;
    weaponRig.remove(state.weapon);
    state.weapon.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
    });
    state.weapon = null;
    state.parts = {};
  }

  function collectParts(model) {
    const parts = {};
    model.traverse((obj) => {
      if (obj.name === 'slide') parts.slide = obj;
      if (obj.name === 'mag') parts.mag = obj;
      if (obj.name === 'cyl') parts.cyl = obj;
      if (obj.name === 'barrels') parts.barrels = obj;
      if (obj.name === 'bolt') parts.bolt = obj;
      if (obj.name === 'pump') parts.pump = obj;
      if (obj.name === 'rightGrip') parts.rightGrip = obj;
      if (obj.name === 'leftGrip') parts.leftGrip = obj;
      if (obj.name === 'grip') parts.rightGrip = obj;
      if (obj.name === 'muzzle') parts.muzzle = obj;
    });
    if (!parts.rightGrip) {
      const fallback = new THREE.Object3D();
      model.add(fallback);
      parts.rightGrip = fallback;
    }
    return parts;
  }

  function setWeapon(model, kind = 'gun', { oneHanded = false } = {}) {
    disposeWeapon();
    state.slotKind = kind;
    state.oneHanded = Boolean(oneHanded);
    if (model) {
      state.weapon = model;
      state.parts = collectParts(model);
      weaponRig.add(model);
    }
    if (kind === 'gun') {
      basePose = HIP_GUN;
      adsPose = ADS_GUN;
    } else if (kind === 'item') {
      basePose = HIP_ITEM;
      adsPose = HIP_ITEM;
    } else {
      basePose = HIP_MELEE;
      adsPose = HIP_MELEE;
    }
    state.action = null;
  }

  function startAction(name, durationMs) {
    state.action = name;
    state.actionStart = performance.now();
    state.actionDur = Math.max(100, durationMs || 500);
  }

  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const q1 = new THREE.Quaternion();
  const q2 = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);

  function placeHand(hand, limb, shoulder, targetPos, targetQuat, side) {
    hand.position.copy(targetPos);
    if (targetQuat) hand.quaternion.copy(targetQuat);
    v1.copy(shoulder).sub(targetPos);
    const len = Math.max(0.12, v1.length());
    limb.position.copy(targetPos);
    q1.setFromUnitVectors(up, v1.normalize());
    limb.quaternion.copy(q1);
    limb.scale.set(1, len, 1);
    limb.visible = true;
    hand.visible = true;
    limb.userData.side = side;
  }

  function update(dt, now = performance.now()) {
    const step = Math.min(dt, 0.1);
    camera.updateMatrixWorld();

    state.aimBlend += ((state.aiming && state.slotKind === 'gun' ? 1 : 0) - state.aimBlend) * Math.min(1, step * 12);
    state.recoil = Math.max(0, state.recoil - step * 6);
    state.spinSpeed = Math.max(0, state.spinSpeed - step * 30);
    state.swayX *= Math.max(0, 1 - step * 6);
    state.swayY *= Math.max(0, 1 - step * 6);
    state.airBlend += ((state.airborne ? 1 : 0) - state.airBlend) * Math.min(1, step * 9);
    state.landK = Math.max(0, state.landK - step * 4);

    const bobAmp = state.moving * (state.sprinting ? 0.03 : 0.016) * (1 - state.aimBlend * 0.7);
    state.bobT += step * (state.sprinting ? 13 : 9) * Math.max(0.3, state.moving);
    const bobX = Math.cos(state.bobT) * bobAmp;
    const bobY = Math.abs(Math.sin(state.bobT)) * bobAmp * 0.8;
    const breathY = Math.sin(now * 0.0016) * 0.0035 * (1 - state.aimBlend * 0.5);

    weaponRig.position.lerpVectors(basePose.pos, adsPose.pos, state.aimBlend);
    weaponRig.rotation.set(
      THREE.MathUtils.lerp(basePose.rot.x, adsPose.rot.x, state.aimBlend),
      THREE.MathUtils.lerp(basePose.rot.y, adsPose.rot.y, state.aimBlend),
      THREE.MathUtils.lerp(basePose.rot.z, adsPose.rot.z, state.aimBlend)
    );
    weaponRig.position.x += bobX - state.swayX * 0.02;
    weaponRig.position.y += bobY + breathY - state.swayY * 0.02 - (state.crouch ? 0.03 : 0) - state.slideTilt * 0.05 - state.airBlend * 0.045 - state.landK * 0.09;
    weaponRig.position.z += state.recoil * 0.07;
    weaponRig.rotation.x -= state.recoil * 0.14 - state.airBlend * 0.1 - state.landK * 0.22;
    weaponRig.rotation.z += state.slideTilt * 0.25;

    let actionT = -1;
    if (state.action) {
      actionT = Math.min(1, (now - state.actionStart) / state.actionDur);
      if (actionT >= 1) state.action = null;
    }

    if (state.action === 'reload' && state.weapon) {
      const t = actionT;
      weaponRig.rotation.z += Math.sin(Math.min(t * 4, 1) * Math.PI * 0.5) * 0.55;
      weaponRig.rotation.x += Math.sin(Math.min(t * 4, 1) * Math.PI * 0.5) * 0.2;
      const mag = state.parts.mag;
      if (mag) {
        const home = mag.userData.homeY ?? (mag.userData.homeY = mag.position.y);
        if (t < 0.35) {
          mag.visible = true;
          mag.position.y = home - (t / 0.35) * 0.3;
        } else if (t < 0.65) {
          mag.visible = t > 0.45;
          const p = Math.max(0, (t - 0.45) / 0.2);
          mag.position.y = home - (1 - p) * 0.3;
        } else {
          mag.visible = true;
          mag.position.y = home;
        }
      }
      const boltPart = state.parts.slide || state.parts.bolt;
      if (boltPart && t > 0.72) {
        const p = (t - 0.72) / 0.28;
        boltPart.userData.homeZ ??= boltPart.position.z;
        boltPart.position.z = boltPart.userData.homeZ + Math.sin(p * Math.PI) * 0.09;
      }
      if (state.parts.pump && t > 0.72) {
        const p = (t - 0.72) / 0.28;
        state.parts.pump.userData.homeZ ??= state.parts.pump.position.z;
        state.parts.pump.position.z = state.parts.pump.userData.homeZ + Math.sin(p * Math.PI) * 0.12;
      }
      if (state.parts.cyl) state.parts.cyl.rotation.z += step * 18;
    } else if (state.action === 'melee' && state.weapon) {
      const p = actionT;
      const swing = p < 0.3 ? -(p / 0.3) * 0.6 : p < 0.6 ? -0.6 + ((p - 0.3) / 0.3) * 1.6 : 1 - ((p - 0.6) / 0.4);
      weaponRig.rotation.x += swing * 0.9;
      weaponRig.rotation.z += swing * 0.4;
      weaponRig.position.z += (p < 0.3 ? p / 0.3 : 1 - (p - 0.3) / 0.7) * 0.12;
    } else if (state.action === 'throw') {
      const p = actionT;
      const wind = p < 0.35 ? (p / 0.35) * 1 : 1 - ((p - 0.35) / 0.65) * 1.4;
      weaponRig.rotation.x += wind * 0.8;
      weaponRig.position.z += p < 0.35 ? (p / 0.35) * 0.18 : Math.max(-0.3, 0.18 - ((p - 0.35) / 0.3) * 0.55);
      if (state.weapon && p > 0.5) state.weapon.visible = false;
    } else if (state.action === 'heal') {
      const p = actionT;
      // Botiquin: se levanta con ambas manos hasta la cara y luego cura
      weaponRig.position.y += Math.sin(p * Math.PI) * 0.22;
      weaponRig.position.z += Math.sin(p * Math.PI) * 0.08;
      weaponRig.rotation.z += Math.sin(p * Math.PI) * 0.35;
      weaponRig.rotation.x += Math.sin(p * Math.PI) * 0.55;
    } else if (state.action === 'draw') {
      const p = actionT;
      // Desenfundado: el arma sube desde abajo con un giro seco
      const drop = (1 - Math.min(1, p * 2.2));
      weaponRig.position.y -= drop * 0.32;
      weaponRig.rotation.x -= drop * 0.85;
      weaponRig.rotation.z += Math.sin(Math.min(p * 1.6, 1) * Math.PI) * 0.38;
    } else if (state.action === 'inspect') {
      const p = actionT;
      weaponRig.rotation.y += Math.sin(p * Math.PI) * 1.4;
      weaponRig.rotation.x += Math.sin(p * Math.PI * 2) * 0.3;
      weaponRig.position.z += Math.sin(p * Math.PI) * 0.1;
    } else if (state.action === 'celebrate') {
      const p = actionT;
      weaponRig.position.y += Math.sin(p * Math.PI) * 0.3;
      weaponRig.rotation.x -= Math.sin(p * Math.PI) * 0.8;
    } else if (state.action === 'dash') {
      const p = actionT;
      weaponRig.position.x += Math.sin(p * Math.PI) * 0.12;
      weaponRig.rotation.z += Math.sin(p * Math.PI) * 0.4;
    }

    if (state.weapon) state.weapon.visible = state.weapon.visible && !(state.action === 'throw' && actionT > 0.5);

    if (state.parts.barrels) state.parts.barrels.rotation.z += step * (8 + state.spinSpeed * 40);

    camera.updateMatrixWorld();
    weaponRig.updateWorldMatrix(true, true);

    let rightTarget = v1.set(0.18, -0.22, -0.4);
    let rightQuat = q2.identity();
    if (state.weapon && state.parts.rightGrip) {
      state.parts.rightGrip.getWorldPosition(rightTarget);
      camera.worldToLocal(rightTarget);
      state.parts.rightGrip.getWorldQuaternion(rightQuat);
      rightQuat.premultiply(camera.quaternion.clone().invert());
    }
    placeHand(rightHand, rightLimb, shoulderR, rightTarget, rightQuat, 1);

    const showLeft = !state.dying && (!state.oneHanded || state.action === 'reload');
    let leftTarget = null;
    if (showLeft && state.weapon && state.parts.leftGrip) {
      leftTarget = new THREE.Vector3();
      state.parts.leftGrip.getWorldPosition(leftTarget);
      camera.worldToLocal(leftTarget);
      const leftQuat = new THREE.Quaternion();
      state.parts.leftGrip.getWorldQuaternion(leftQuat);
      leftQuat.premultiply(camera.quaternion.clone().invert());
      placeHand(leftHand, leftLimb, shoulderL, leftTarget, leftQuat, -1);
    } else if (showLeft && !state.weapon) {
      const idle = new THREE.Vector3(-0.22, -0.3 + Math.sin(now * 0.0016) * 0.006, -0.42);
      placeHand(leftHand, leftLimb, shoulderL, idle, null, -1);
    } else {
      leftHand.visible = false;
      leftLimb.visible = false;
    }

    if (hooks.onUpdate) hooks.onUpdate(step);
  }

  function playShot() {
    state.recoil = Math.min(1, state.recoil + (state.slotKind === 'gun' ? 0.5 : 0.2));
    state.spinSpeed = Math.min(1.5, state.spinSpeed + 0.4);
    const boltPart = state.parts.slide || state.parts.bolt;
    if (boltPart) {
      boltPart.userData.homeZ ??= boltPart.position.z;
      boltPart.position.z = boltPart.userData.homeZ + 0.05;
      setTimeout(() => {
        if (boltPart) boltPart.position.z = boltPart.userData.homeZ ?? boltPart.position.z;
      }, 90);
    }
    if (state.parts.muzzle && hooks.onMuzzle) {
      state.parts.muzzle.getWorldPosition(v2);
      hooks.onMuzzle(v2.clone());
    }
    if (hooks.onShell && state.slotKind === 'gun') {
      v2.set(0.3, -0.15, -0.3);
      hooks.onShell(v2.clone());
    }
  }

  function addSway(dx, dy) {
    state.swayX = THREE.MathUtils.clamp(state.swayX + dx * 0.02, -1, 1);
    state.swayY = THREE.MathUtils.clamp(state.swayY + dy * 0.02, -1, 1);
  }

  return {
    rig,
    setWeapon,
    setPalette(p) {
      if (!p) return;
      if (p.skinColor != null) {
        rightHand.userData.skin.color.set(p.skinColor);
        leftHand.userData.skin.color.set(p.skinColor);
      }
      // Mangas/ropa reales: sleeveColor manda sobre shirtColor; los acentos
      // (banda, franja y pun~o) siguen el mismo color para un look coherente.
      const sleeve = p.sleeveColor ?? p.shirtColor;
      if (sleeve != null) {
        const cuff = new THREE.Color(sleeve).lerp(new THREE.Color(0xffffff), 0.72);
        rightLimb.material.color.set(sleeve);
        leftLimb.material.color.set(sleeve);
        rightLimb.userData.cuff.color.copy(cuff);
        leftLimb.userData.cuff.color.copy(cuff);
        for (const hand of [rightHand, leftHand]) {
          hand.userData.band?.color.set(sleeve);
          hand.userData.stripe2?.color.set(sleeve);
          hand.userData.stripe1?.color.copy(cuff);
        }
      }
      if (p.gloveColor != null) {
        for (const hand of [rightHand, leftHand]) {
          hand.userData.band?.color.set(p.gloveColor);
        }
      }
      // Proporciones reales del avatar de Boxity (getProportions)
      if (p.armLength != null || p.shoulderWidth != null) {
        const len = THREE.MathUtils.clamp((p.armLength ?? 0.75) / 0.75, 0.85, 1.3);
        const thick = THREE.MathUtils.clamp((p.shoulderWidth ?? 0.5) / 0.5, 0.85, 1.3);
        for (const limb of [rightLimb, leftLimb]) limb.scale.set(thick, len, thick);
        for (const hand of [rightHand, leftHand]) hand.scale.setScalar(thick);
      }
      if (p.skinTexture) {
        try {
          const tex = new THREE.TextureLoader().load(p.skinTexture);
          tex.colorSpace = THREE.SRGBColorSpace;
          for (const hand of [rightHand, leftHand]) {
            hand.userData.skin.map = tex;
            hand.userData.skin.color.set(0xffffff);
            hand.userData.skin.needsUpdate = true;
          }
        } catch (err) {
          console.warn('[rig] skin texture', err);
        }
      }
    },
    setState(patch = {}) {
      Object.assign(state, {
        moving: patch.moving ?? state.moving,
        sprinting: patch.sprinting ?? state.sprinting,
        crouch: patch.crouch ?? state.crouch,
        airborne: patch.airborne ?? state.airborne,
        aiming: patch.aiming ?? state.aiming,
        dying: patch.dying ?? state.dying,
      });
      if (patch.slideTilt != null) state.slideTilt = patch.slideTilt;
    },
    playShot,
    playDraw: (dur = 300) => startAction('draw', dur),
    playReload: (dur = 1600) => startAction('reload', dur),
    playMelee: (dur = 450) => startAction('melee', dur),
    playThrow: (dur = 600) => startAction('throw', dur),
    playHeal: (dur = 1400) => startAction('heal', dur),
    playInspect: (dur = 1800) => startAction('inspect', dur),
    playCelebrate: (dur = 1200) => startAction('celebrate', dur),
    playDash: (dur = 300) => startAction('dash', dur),
    playLand(strength = 0.6) {
      state.landK = THREE.MathUtils.clamp(state.landK + strength, 0, 1);
    },
    addSway,
    isBusy: () => Boolean(state.action),
    update,
    FP_STEP,
  };
}
