import * as THREE from 'three';
import {
  playReloadClick,
  playBoltSlam,
  playShot,
  startRotor,
  stopRotor,
  startWind,
  stopWind,
  playParachuteOpen,
  playDeepExplosion,
  playEpicChord,
} from './sounds.js';

const STEP = 1000 / 40;
const DURATION = 40000;
const FLAG = 'lucha-libre:trailer-v2';

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = THREE.MathUtils.lerp;
const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (p) => p * p * (3 - 2 * p);
const segment = (t, start, end) => smooth(clamp01((t - start) / (end - start)));

const PISTOL_HOME = { x: 0.18, y: 1.3, z: 0.45 };
const AK_HOME = { x: 0.2, y: 1.28, z: 0.45 };
const KICKS = [1800, 5000, 5740, 27450, 27600, 27750, 30050, 30200, 30350];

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
  [7000, -0.3, 1.4, 0.06, 0.4, 0.0],
  [7400, -0.4, 1.52, 0.02, 0.35, 0.12],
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

const GRENADE_LAND = v3(3, 0.35, -11);
const GRENADE_LAND2 = v3(-4.5, 0.35, -7);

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
  let grenadeFlying = false;
  let grenades = [];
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

  function explode(at, born) {
    playDeepExplosion();
    const flash = new THREE.Mesh(
      new THREE.SphereGeometry(0.6, 14, 10),
      new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 1 }),
    );
    flash.position.copy(at);
    scene.add(flash);
    fx.push({ mesh: flash, kind: 'flash', born, growth: 9, life: 0.45 });
    for (let i = 0; i < 10; i += 1) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.7 + Math.random() * 0.7, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0x3c4048, transparent: true, opacity: 0.75, roughness: 1 }),
      );
      puff.position.copy(at).add(v3((Math.random() - 0.5) * 2.4, 0.3 + Math.random() * 0.6, (Math.random() - 0.5) * 2.4));
      scene.add(puff);
      fx.push({ mesh: puff, kind: 'smoke', born: born + Math.random() * 500, drift: v3((Math.random() - 0.5) * 0.8, 1.1 + Math.random() * 0.9, (Math.random() - 0.5) * 0.8) });
    }
  }

  function muzzleFlash(born) {
    const flash = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 1 }),
    );
    flash.position.copy(playerRoot.position).add(v3(0.3, 1.3, -0.2));
    scene.add(flash);
    fx.push({ mesh: flash, kind: 'flash', born, growth: 2.5, life: 0.16 });
  }

  function fireTracer(from, to, born) {
    const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.95 }));
    scene.add(line);
    fx.push({ mesh: line, kind: 'tracer', born });
  }

  function burstVolley(born) {
    muzzleFlash(born);
    const from = playerRoot.position.clone().add(v3(0.3, 1.2, -0.2));
    const targets = [v3(2, 0.7, -9), v3(5, 0.6, -14), v3(-3, 0.9, -6), v3(0, 1.4, -11.5)];
    for (let i = 0; i < 3; i += 1) {
      const to = targets[Math.floor(Math.random() * targets.length)];
      fireTracer(from, to, born + i * 90);
    }
    playShot('ak27');
  }

  function throwGrenade(land, t) {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x5a3a2a, roughness: 0.7, metalness: 0.3 }),
    );
    mesh.position.copy(playerRoot.position).add(v3(0, 1.4, 0));
    scene.add(mesh);
    grenades.push({ mesh, from: mesh.position.clone(), to: land, thrown: t });
    grenadeFlying = true;
  }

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
    { at: 7000, run: () => playReloadClick('mag') },
    { at: 19200, run: () => startWind() },
    { at: 24000, run: () => { parachute.visible = true; stopWind(); playParachuteOpen(); } },
    { at: 25500, run: () => { grenadeProp.visible = true; } },
    { at: 26200, run: () => { grenadeProp.visible = false; throwGrenade(GRENADE_LAND, 26200); } },
    { at: 26850, run: () => explode(GRENADE_LAND, 26850) },
    { at: 27400, run: () => burstVolley(27400) },
    { at: 27950, run: () => burstVolley(27950) },
    { at: 29000, run: () => { grenadeProp.visible = true; } },
    { at: 29600, run: () => { grenadeProp.visible = false; throwGrenade(GRENADE_LAND2, 29600); } },
    { at: 30250, run: () => explode(GRENADE_LAND2, 30250) },
    { at: 30550, run: () => burstVolley(30550) },
    {
      at: 32500,
      run: () => {
        if (final) final.textContent = '🔥 ¡LA BATALLA COMIENZA AHORA! ÚNETE A TU EQUIPO, CONQUISTA EL RING Y CONVIÉRTETE EN LEYENDA 🏆';
        final?.classList.add('show');
        playEpicChord();
      },
    },
    {
      at: 35200,
      run: () => {
        parachute.visible = false;
        for (let i = 0; i < 4; i += 1) {
          const puff = new THREE.Mesh(
            new THREE.SphereGeometry(0.4 + Math.random() * 0.3, 8, 6),
            new THREE.MeshStandardMaterial({ color: 0x8a8577, transparent: true, opacity: 0.5, roughness: 1 }),
          );
          puff.position.copy(playerRoot.position).add(v3((Math.random() - 0.5) * 1.4, 0.2, (Math.random() - 0.5) * 1.4));
          scene.add(puff);
          fx.push({ mesh: puff, kind: 'smoke', born: 35200, drift: v3((Math.random() - 0.5) * 1.2, 0.5, (Math.random() - 0.5) * 1.2) });
        }
      },
    },
    { at: 39200, run: () => root?.classList.add('fade') },
  ];

  const SUBTITLES = [
    { at: 0, text: 'PREPÁRATE PARA EL COMBATE' },
    { at: 10200, text: 'ABORDA EL HELICÓPTERO DE DESPLIEGUE' },
    { at: 18200, text: 'SALTA, DOMINA EL CIELO Y LAS CALLES' },
    { at: 31800, text: '' },
  ];

  function actorPose(t, out) {
    if (t < 10000) {
      out.pos.set(0, 65, 8);
      out.yaw = 0;
      return;
    }
    if (t < 13600) {
      const p = segment(t, 10000, 13600);
      out.pos.set(lerp(0, 6.3, p), 65 + Math.abs(Math.sin(t / 130)) * 0.1, lerp(8, 2.2, p));
      out.yaw = lerp(0, -Math.PI / 2, p);
      return;
    }
    if (t < 18000) {
      out.pos.set(6.3, 65 + Math.sin(t / 420) * 0.03, 2.2);
      out.yaw = -Math.PI / 2;
      return;
    }
    if (t < 19400) {
      const p = smooth(clamp01((t - 18000) / 1400));
      out.pos.set(lerp(6.3, 9.9, p), 65 + Math.sin(p * Math.PI) * 0.35, lerp(2.2, -0.9, p));
      out.yaw = -Math.PI / 2;
      return;
    }
    if (t < 24000) {
      const p = (t - 19400) / 4600;
      out.pos.set(lerp(9.9, 6.8, p), 65 - 27.5 * p * p, lerp(-0.9, -7.5, p));
      out.yaw = Math.PI * 0.9;
      return;
    }
    if (t < 32000) {
      const p = (t - 24000) / 8000;
      out.pos.set(lerp(6.8, 4, p), 37.5 - 33 * p, lerp(-7.5, -12.5, p));
      out.yaw = Math.PI;
      return;
    }
    if (t < 35200) {
      const p = (t - 32000) / 3200;
      out.pos.set(lerp(4, 4.4, p), Math.max(0, 4.5 - 4.5 * p), lerp(-12.5, -13, p));
      out.yaw = Math.PI;
      return;
    }
    out.pos.set(4.4, 0, -13);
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
    const show = t < 10000;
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

  function updateGrenades(t) {
    for (const g of grenades) {
      const p = clamp01((t - g.thrown) / 1100);
      g.mesh.position.lerpVectors(g.from, g.to, p);
      g.mesh.position.y += Math.sin(p * Math.PI) * 3;
      g.mesh.rotation.x += 0.22;
    }
  }

  function updateFx(t) {
    for (let i = fx.length - 1; i >= 0; i -= 1) {
      const effect = fx[i];
      const age = (t - effect.born) / 1000;
      if (age < 0) continue;
      if (effect.kind === 'flash') {
        effect.mesh.scale.setScalar(1 + age * (effect.growth ?? 9));
        effect.mesh.material.opacity = Math.max(0, 1 - (age / (effect.life ?? 0.45)) * 1.15);
        if (age > (effect.life ?? 0.45)) {
          scene.remove(effect.mesh);
          fx.splice(i, 1);
        }
      } else if (effect.kind === 'tracer') {
        effect.mesh.material.opacity = Math.max(0, 0.95 - age * 4.5);
        if (age > 0.22) {
          scene.remove(effect.mesh);
          effect.mesh.geometry.dispose();
          effect.mesh.material.dispose();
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
  const tmpC = v3(0, 0, 0);

  function apply(t) {
    actorPose(t, actor);
    playerRoot.position.copy(actor.pos);
    playerRoot.rotation.y = actor.yaw;
    if (head) head.visible = t >= 10000;
    applyArms(t);
    applyWeapons(t);
    updateGrenades(t);
    updateFx(t);

    let fov = 58;
    if (t < 10000) {
      const sway = Math.sin(t / 620) * 0.03;
      camPos.copy(playerRoot.position).add(tmpA.set(0.02, 1.66 + sway * 0.4, -0.32));
      camLook.copy(playerRoot.position).add(tmpB.set(0.12, 1.18 + sway, 1.6));
      fov = 64;
    } else if (t < 14000) {
      const p = segment(t, 10000, 14000);
      camPos.copy(playerRoot.position).add(tmpA.set(lerp(-3.1, -2.4, p), lerp(2.0, 1.75, p), lerp(2.8, 2.0, p)));
      camLook.copy(playerRoot.position).add(tmpB.set(0, 1.15, 0));
      fov = 58;
    } else if (t < 18000) {
      const p = segment(t, 14000, 18000);
      camPos.set(lerp(10.5, 15.5, p), lerp(66.6, 69.2, p), lerp(5.5, -3.5, p));
      camLook.lerpVectors(tmpC.set(6.3, 66.3, 2.2), tmpB.set(0, 67.5, -3), p);
      fov = lerp(58, 66, p);
    } else if (t < 19400) {
      const p = segment(t, 18000, 19400);
      camPos.copy(playerRoot.position).add(tmpA.set(lerp(3.6, 4.6, p), lerp(2.3, 2.0, p), lerp(4.2, 3.4, p)));
      camLook.copy(playerRoot.position).add(tmpB.set(0, 1.2, 0));
      fov = 62;
    } else if (t < 24000) {
      const p = segment(t, 19400, 24000);
      camPos.copy(playerRoot.position).add(tmpA.set(lerp(5.5, 4, p), lerp(3.2, 2.2, p), lerp(7.5, 5.5, p)));
      camLook.copy(playerRoot.position);
      fov = 72;
    } else if (t < 32000) {
      camPos.copy(playerRoot.position).add(tmpA.set(4.6, 2.4, 6.2));
      camLook.copy(playerRoot.position);
      if (t >= 26500 && t < 27700) {
        camLook.lerp(GRENADE_LAND, 0.65);
      } else if (t >= 29300 && t < 30500) {
        camLook.lerp(GRENADE_LAND2, 0.65);
      }
      fov = 68;
    } else {
      const p = segment(t, 32000, 40000);
      const angle = lerp(2.3, 3.9, p);
      const radius = lerp(6.2, 7.4, p);
      camPos.set(
        playerRoot.position.x + Math.sin(angle) * radius,
        playerRoot.position.y + lerp(1.7, 2.7, p),
        playerRoot.position.z + Math.cos(angle) * radius,
      );
      camLook.copy(playerRoot.position).add(tmpB.set(0, 1.35, 0));
      fov = 50;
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

  function clearFx() {
    for (const effect of fx) {
      scene.remove(effect.mesh);
      if (effect.kind === 'tracer') {
        effect.mesh.geometry.dispose();
        effect.mesh.material.dispose();
      }
    }
    fx = [];
    for (const g of grenades) scene.remove(g.mesh);
    grenades = [];
    grenadeFlying = false;
  }

  function restore() {
    try {
      stopRotor();
      stopWind();
      clearFx();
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
    } finally {
      try {
        document.body.classList.remove('cinematic-playing');
      } catch {}
      active = false;
      try {
        onDone?.();
      } catch {}
    }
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
    try {
      document.body.classList.add('cinematic-playing');
    } catch {}
    clearFx();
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
