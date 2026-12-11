import * as THREE from 'three';
import {
  playReloadClick,
  playBoltSlam,
  startRotor,
  stopRotor,
  startWind,
  stopWind,
  playParachuteOpen,
  playDeepExplosion,
  playEpicChord,
} from './sounds.js';

const STEP = 1000 / 40;
const DURATION = 20000;
const FLAG = 'lucha-libre:trailer-v1';

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = THREE.MathUtils.lerp;
const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (p) => p * p * (3 - 2 * p);
const segment = (t, start, end) => smooth(clamp01((t - start) / (end - start)));

const PISTOL_HOME = { x: 0.18, y: 1.3, z: 0.45 };
const AK_HOME = { x: 0.2, y: 1.28, z: 0.45 };
const KICKS = [1800, 5000, 5740];

function makePropGun(length, height, color) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, height, length),
    new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.55 }),
  );
  group.add(body);
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.2, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x2c2f36, roughness: 0.8 }),
  );
  grip.position.set(0, -height / 2 - 0.08, length * 0.28);
  group.add(grip);
  return group;
}

function makeArm() {
  const group = new THREE.Group();
  const sleeve = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.13, 0.46, 4, 10),
    new THREE.MeshStandardMaterial({ color: 0x315d9c, roughness: 0.85 }),
  );
  sleeve.position.y = -0.26;
  sleeve.castShadow = true;
  group.add(sleeve);
  const cuff = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.13, 0.09, 10),
    new THREE.MeshStandardMaterial({ color: 0x24457a, roughness: 0.9 }),
  );
  cuff.position.y = -0.5;
  group.add(cuff);
  const hand = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xe4b99a, roughness: 0.7 }),
  );
  hand.position.y = -0.6;
  hand.castShadow = true;
  group.add(hand);
  return group;
}

function poseKeys(t, keys, out) {
  if (t <= keys[0][0]) {
    out.pos.set(keys[0][1], keys[0][2], keys[0][3]);
    out.rx = keys[0][4];
    out.rz = keys[0][5];
    return;
  }
  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const p = smooth((t - a[0]) / (b[0] - a[0]));
      out.pos.set(lerp(a[1], b[1], p), lerp(a[2], b[2], p), lerp(a[3], b[3], p));
      out.rx = lerp(a[4], b[4], p);
      out.rz = lerp(a[5], b[5], p);
      return;
    }
  }
  const last = keys[keys.length - 1];
  out.pos.set(last[1], last[2], last[3]);
  out.rx = last[4];
  out.rz = last[5];
}

const LEFT_KEYS = [
  [0, -0.4, 1.52, 0.02, 0.35, 0.12],
  [300, -0.4, 1.52, 0.02, 0.35, 0.12],
  [1100, -0.34, 1.35, 0.08, 0.05, 0.05],
  [1200, -0.34, 1.35, 0.08, 0.05, 0.05],
  [1800, -0.25, 1.52, 0.05, 1.05, -0.45],
  [2400, -0.4, 1.52, 0.02, 0.35, 0.12],
  [3000, -0.4, 1.52, 0.02, 0.35, 0.12],
  [3400, -0.34, 1.35, 0.08, 0.05, 0.05],
  [3550, -0.34, 1.35, 0.08, 0.05, 0.05],
  [5000, -0.25, 1.52, 0.05, 1.05, -0.45],
  [5300, -0.05, 1.55, 0.14, 0.35, -0.6],
  [5480, -0.05, 1.55, 0.3, 0.3, -0.6],
  [5750, -0.4, 1.52, 0.02, 0.35, 0.12],
  [6600, -0.4, 1.52, 0.02, 0.35, 0.12],
];

const RIGHT_KEYS = [
  [0, 0.42, 1.45, 0.04, 0.25, -0.15],
  [300, 0.36, 1.44, 0.14, 0.85, -0.2],
  [2400, 0.42, 1.45, 0.04, 0.25, -0.15],
  [3000, 0.42, 1.45, 0.04, 0.25, -0.15],
  [3400, 0.36, 1.44, 0.14, 0.85, -0.2],
  [6600, 0.36, 1.44, 0.14, 0.85, -0.2],
  [6900, 0.42, 1.45, 0.04, 0.25, -0.15],
];

export function createTrailer({ scene, camera, playerRoot, head, parachute, rig, onDone }) {
  const root = document.querySelector('#cinema');
  const subtitle = document.querySelector('#cinema-subtitle');
  const final = document.querySelector('#cinema-final');
  const skipButton = document.querySelector('#cinema-skip');

  let active = false;
  let stepIndex = 0;
  let accum = 0;
  let last = null;
  let cueIndex = 0;
  let subtitlePhase = -1;
  let cameraParent = null;
  let cameraFov = camera.fov;
  let grenadeMesh = null;
  let grenadeFlying = false;
  let fx = [];

  const pistol = makePropGun(0.34, 0.13, 0x33383f);
  const ak = makePropGun(0.85, 0.15, 0x4a3524);
  pistol.position.set(PISTOL_HOME.x, PISTOL_HOME.y, PISTOL_HOME.z);
  ak.position.set(AK_HOME.x, AK_HOME.y, AK_HOME.z);
  pistol.visible = false;
  ak.visible = false;
  playerRoot.add(pistol, ak);

  const armL = makeArm();
  const armR = makeArm();
  playerRoot.add(armL, armR);

  const grenadeProp = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x5a3a2a, roughness: 0.7, metalness: 0.3 }),
  );
  grenadeProp.position.set(0.28, 1.34, 0.42);
  grenadeProp.visible = false;
  playerRoot.add(grenadeProp);

  const GRENADE_LAND = v3(3, 0.35, -11);

  const cues = [
    { at: 120, run: () => startRotor() },
    { at: 300, run: () => { pistol.visible = true; playReloadClick('mag'); } },
    { at: 1100, run: () => playReloadClick('mag') },
    { at: 1800, run: () => playReloadClick('mag') },
    { at: 2400, run: () => { pistol.visible = false; playReloadClick('holster'); } },
    { at: 3000, run: () => { ak.visible = true; playReloadClick('draw'); } },
    { at: 3400, run: () => playReloadClick('mag') },
    { at: 5000, run: () => playReloadClick('mag') },
    { at: 5300, run: () => playBoltSlam() },
    { at: 8800, run: () => { stopRotor(); startWind(); } },
    { at: 13100, run: () => { parachute.visible = true; stopWind(); playParachuteOpen(); } },
    { at: 13600, run: () => { grenadeProp.visible = true; } },
    {
      at: 14300,
      run: () => {
        grenadeProp.visible = false;
        grenadeMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 10, 8),
          new THREE.MeshStandardMaterial({ color: 0x5a3a2a, roughness: 0.7, metalness: 0.3 }),
        );
        grenadeMesh.position.copy(playerRoot.position).add(v3(0, 1.4, 0));
        scene.add(grenadeMesh);
        grenadeFlying = true;
      },
    },
    {
      at: 15800,
      run: () => {
        playDeepExplosion();
        const flash = new THREE.Mesh(
          new THREE.SphereGeometry(0.6, 14, 10),
          new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 1 }),
        );
        flash.position.copy(GRENADE_LAND);
        scene.add(flash);
        fx.push({ mesh: flash, kind: 'flash', born: 15800 });
        for (let i = 0; i < 10; i += 1) {
          const puff = new THREE.Mesh(
            new THREE.SphereGeometry(0.7 + Math.random() * 0.7, 10, 8),
            new THREE.MeshStandardMaterial({ color: 0x3c4048, transparent: true, opacity: 0.75, roughness: 1 }),
          );
          puff.position.copy(GRENADE_LAND).add(v3((Math.random() - 0.5) * 2.4, 0.3 + Math.random() * 0.6, (Math.random() - 0.5) * 2.4));
          scene.add(puff);
          fx.push({ mesh: puff, kind: 'smoke', born: 15800 + Math.random() * 500, drift: v3((Math.random() - 0.5) * 0.8, 1.1 + Math.random() * 0.9, (Math.random() - 0.5) * 0.8) });
        }
      },
    },
    {
      at: 17200,
      run: () => {
        final?.classList.add('show');
        playEpicChord();
      },
    },
    {
      at: 17700,
      run: () => {
        parachute.visible = false;
        for (let i = 0; i < 4; i += 1) {
          const puff = new THREE.Mesh(
            new THREE.SphereGeometry(0.4 + Math.random() * 0.3, 8, 6),
            new THREE.MeshStandardMaterial({ color: 0x8a8577, transparent: true, opacity: 0.5, roughness: 1 }),
          );
          puff.position.copy(playerRoot.position).add(v3((Math.random() - 0.5) * 1.4, 0.2, (Math.random() - 0.5) * 1.4));
          scene.add(puff);
          fx.push({ mesh: puff, kind: 'smoke', born: 17700, drift: v3((Math.random() - 0.5) * 1.2, 0.5, (Math.random() - 0.5) * 1.2) });
        }
      },
    },
    { at: 19100, run: () => root?.classList.add('fade') },
  ];

  const SUBTITLES = [
    { at: 0, text: 'PREPÁRATE PARA EL COMBATE' },
    { at: 6000, text: 'SALTA SIN MIEDO AL PUEBLO' },
    { at: 11000, text: 'DOMINA EL CIELO Y LAS CALLES' },
    { at: 16500, text: '' },
  ];

  function actorPose(t, out) {
    if (t < 6000) {
      out.pos.set(0, 65, 8);
      out.yaw = -1.2;
      return;
    }
    if (t < 8600) {
      const p = segment(t, 6000, 8600);
      out.pos.set(lerp(0, 8.1, p), 65 + Math.abs(Math.sin(t / 130)) * 0.1, lerp(8, 0, p));
      out.yaw = -Math.PI / 2 + (p - 0.5) * 0.2;
      return;
    }
    if (t < 9400) {
      const p = clamp01((t - 8600) / 800);
      out.pos.set(lerp(8.1, 9.7, smooth(p)), 65 + Math.sin(p * Math.PI) * 0.3, lerp(0, -0.8, p));
      out.yaw = -Math.PI / 2;
      return;
    }
    if (t < 11300) {
      const p = (t - 9400) / 1900;
      out.pos.set(lerp(9.7, 7.5, p), 65 - 10 * p * p, lerp(-0.8, -4, p));
      out.yaw = Math.PI;
      return;
    }
    if (t < 13100) {
      const p = (t - 11300) / 1800;
      out.pos.set(lerp(7.5, 2, p), 55 - 20.5 * p * p, lerp(-4, -11.5, p));
      out.yaw = Math.PI;
      return;
    }
    if (t < 17700) {
      const p = clamp01((t - 13100) / 4600);
      out.pos.set(lerp(2, 4, p), Math.max(0, 34.5 - 7.5 * ((t - 13100) / 1000)), lerp(-11.5, -13, p));
      out.yaw = Math.PI;
      return;
    }
    out.pos.set(4, 0, -13);
    out.yaw = Math.PI;
  }

  function kickAmount(t) {
    let kick = 0;
    for (const at of KICKS) {
      const p = (t - at) / 260;
      if (p > 0 && p < 1) kick = Math.max(kick, Math.sin(p * Math.PI));
    }
    return kick;
  }

  const leftPose = { pos: v3(0, 0, 0), rx: 0, rz: 0 };
  const rightPose = { pos: v3(0, 0, 0), rx: 0, rz: 0 };

  function applyArms(t) {
    const show = t < 6600;
    armL.visible = show;
    armR.visible = show;
    if (!show) return;
    poseKeys(t, LEFT_KEYS, leftPose);
    armL.position.copy(leftPose.pos);
    armL.rotation.set(leftPose.rx, 0, leftPose.rz);
    poseKeys(t, RIGHT_KEYS, rightPose);
    armR.position.copy(rightPose.pos);
    armR.rotation.set(rightPose.rx, 0, rightPose.rz);
  }

  function applyWeapons(t) {
    const kick = kickAmount(t);
    if (pistol.visible) {
      const raise = segment(t, 300, 700);
      pistol.position.set(PISTOL_HOME.x, lerp(1.05, PISTOL_HOME.y, raise) + Math.sin(t / 150) * 0.012, PISTOL_HOME.z + kick * 0.06);
      pistol.rotation.x = kick * 0.14 - (1 - raise) * 0.5;
    }
    if (ak.visible) {
      const raise = segment(t, 3000, 3400);
      ak.position.set(AK_HOME.x, lerp(0.72, AK_HOME.y, raise) + Math.sin(t / 170) * 0.014, lerp(0.6, AK_HOME.z, raise) + kick * 0.07);
      ak.rotation.x = kick * 0.12 - (1 - raise) * 0.6;
    }
  }

  function updateFx(t) {
    for (let i = fx.length - 1; i >= 0; i -= 1) {
      const effect = fx[i];
      const age = (t - effect.born) / 1000;
      if (age < 0) continue;
      if (effect.kind === 'flash') {
        effect.mesh.scale.setScalar(1 + age * 9);
        effect.mesh.material.opacity = Math.max(0, 1 - age * 2.6);
        if (age > 0.45) {
          scene.remove(effect.mesh);
          fx.splice(i, 1);
        }
      } else {
        effect.mesh.position.addScaledVector(effect.drift, STEP / 1000);
        effect.mesh.scale.setScalar(1 + age * 0.7);
        effect.mesh.material.opacity = Math.max(0, 0.75 - age * 0.34);
        if (age > 2.3) {
          scene.remove(effect.mesh);
          fx.splice(i, 1);
        }
      }
    }
  }

  const actor = { pos: v3(0, 65, 8), yaw: 0 };
  const camPos = v3(0, 0, 0);
  const camLook = v3(0, 0, 0);
  const tmpA = v3(0, 0, 0);
  const tmpB = v3(0, 0, 0);

  function apply(t) {
    actorPose(t, actor);
    playerRoot.position.copy(actor.pos);
    playerRoot.rotation.y = actor.yaw;
    applyArms(t);
    applyWeapons(t);

    if (grenadeFlying && grenadeMesh) {
      const p = clamp01((t - 14300) / 1500);
      tmpA.copy(playerRoot.position).add(v3(0, 1.4, 0));
      grenadeMesh.position.lerpVectors(tmpA, GRENADE_LAND, p);
      grenadeMesh.position.y += Math.sin(p * Math.PI) * 2;
      grenadeMesh.rotation.x += 0.22;
    }
    updateFx(t);

    let fov = 58;
    if (t < 3000) {
      const p = segment(t, 0, 3000);
      camPos.set(lerp(3.4, 2.6, p), lerp(66.95, 66.6, p), lerp(6.3, 5.5, p));
      camLook.set(0.2, 66.6, 7.9);
      fov = 54;
    } else if (t < 6000) {
      const p = segment(t, 3000, 6000);
      const angle = lerp(0.85, 2.15, p);
      camPos.set(Math.sin(angle) * 3.2, 66.35 + Math.sin(p * Math.PI) * 0.4, 5.6 + Math.cos(angle) * 2.6);
      camLook.set(0, 66.35, 7.4);
      fov = 50;
    } else if (t < 8600) {
      const p = segment(t, 6000, 8600);
      tmpA.set(lerp(4.2, -3.8, p), lerp(0.9, 1.5, p), lerp(-1.5, -2.6, p));
      camPos.copy(playerRoot.position).add(tmpA);
      camLook.copy(playerRoot.position).add(tmpB.set(0, 1.2, 0));
      fov = 60;
    } else if (t < 11300) {
      const p = segment(t, 8600, 11300);
      tmpA.set(lerp(3.2, 2.2, p), lerp(2.6, 1.8, p), lerp(5.5, 4, p));
      camPos.copy(playerRoot.position).add(tmpA);
      camLook.copy(playerRoot.position);
      fov = 66;
    } else if (t < 14300) {
      const p = segment(t, 11300, 14300);
      tmpA.set(lerp(8, 11, p), lerp(3, 2.5, p), lerp(11, 14, p));
      camPos.copy(playerRoot.position).add(tmpA);
      camLook.copy(playerRoot.position);
      fov = 68;
    } else if (t < 16500) {
      const p = segment(t, 14300, 15400);
      tmpA.set(11, 2.5, 14);
      camPos.copy(playerRoot.position).add(tmpA);
      camLook.lerpVectors(playerRoot.position, GRENADE_LAND, p);
      fov = 70;
    } else {
      const p = segment(t, 16500, 20000);
      const angle = lerp(2.2, 3.7, p);
      const radius = lerp(6.5, 7.6, p);
      camPos.set(
        playerRoot.position.x + Math.sin(angle) * radius,
        playerRoot.position.y + lerp(1.6, 2.8, p),
        playerRoot.position.z + Math.cos(angle) * radius,
      );
      camLook.copy(playerRoot.position).add(tmpB.set(0, 1.35, 0));
      fov = 52;
    }
    camPos.x += Math.sin(t / 700) * 0.06;
    camPos.y += Math.sin(t / 560) * 0.05;
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  function applySubtitle(t) {
    let phase = -1;
    for (let i = SUBTITLES.length - 1; i >= 0; i -= 1) {
      if (t >= SUBTITLES[i].at) {
        phase = i;
        break;
      }
    }
    if (phase === subtitlePhase || !subtitle) return;
    subtitlePhase = phase;
    if (phase < 0 || !SUBTITLES[phase].text) {
      subtitle.classList.remove('show');
      return;
    }
    subtitle.textContent = SUBTITLES[phase].text;
    subtitle.classList.add('show');
  }

  function restore() {
    stopRotor();
    stopWind();
    for (const effect of fx) scene.remove(effect.mesh);
    fx = [];
    if (grenadeMesh) scene.remove(grenadeMesh);
    grenadeMesh = null;
    playerRoot.remove(pistol, ak, grenadeProp, armL, armR);
    parachute.visible = false;
    if (head) head.visible = false;
    if (rig) rig.visible = true;
    if (cameraParent) {
      cameraParent.add(camera);
      camera.position.set(0, 1.62, 0);
      camera.rotation.set(0, 0, 0);
      camera.fov = cameraFov;
      camera.updateProjectionMatrix();
    }
    playerRoot.position.set(0, 65, 8);
    playerRoot.rotation.set(0, 0, 0);
    if (root) {
      root.hidden = true;
      root.classList.remove('play', 'fade');
    }
    subtitle?.classList.remove('show');
    final?.classList.remove('show');
    document.removeEventListener('keydown', onKey);
    skipButton?.removeEventListener('click', skip);
    active = false;
    onDone?.();
  }

  function onKey(event) {
    if (event.code === 'Space') {
      event.preventDefault();
      skip();
    }
  }

  function skip() {
    if (active) restore();
  }

  function shouldPlay() {
    try {
      return sessionStorage.getItem(FLAG) === null;
    } catch {
      return true;
    }
  }

  function start() {
    if (active) return;
    try {
      sessionStorage.setItem(FLAG, '1');
    } catch {}
    active = true;
    stepIndex = 0;
    accum = 0;
    last = null;
    cueIndex = 0;
    subtitlePhase = -1;
    grenadeFlying = false;
    cameraFov = camera.fov;
    cameraParent = camera.parent;
    if (head) head.visible = true;
    if (rig) rig.visible = false;
    scene.attach(camera);
    if (document.pointerLockElement) document.exitPointerLock();
    if (root) {
      root.hidden = false;
      requestAnimationFrame(() => root.classList.add('play'));
    }
    document.addEventListener('keydown', onKey);
    skipButton?.addEventListener('click', skip);
  }

  function update(now) {
    if (!active) return;
    if (last === null) last = now;
    accum += Math.min(200, now - last);
    last = now;
    while (accum >= STEP && active) {
      accum -= STEP;
      stepIndex += 1;
      const t = stepIndex * STEP;
      while (cueIndex < cues.length && t >= cues[cueIndex].at) {
        cues[cueIndex].run();
        cueIndex += 1;
      }
      applySubtitle(t);
      apply(Math.min(t, DURATION));
      if (t >= DURATION) restore();
    }
  }

  return {
    get active() {
      return active;
    },
    shouldPlay,
    start,
    skip,
    update,
  };
}
