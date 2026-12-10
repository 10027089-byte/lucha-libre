import * as THREE from 'three';
import {
  playReloadClick,
  playBoltSlam,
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
  pistol.position.set(0.26, 1.32, 0.42);
  ak.position.set(0.26, 1.3, 0.42);
  pistol.visible = false;
  ak.visible = false;
  playerRoot.add(pistol, ak);

  const grenadeProp = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x5a3a2a, roughness: 0.7, metalness: 0.3 }),
  );
  grenadeProp.position.set(0.28, 1.34, 0.42);
  grenadeProp.visible = false;
  playerRoot.add(grenadeProp);

  const GRENADE_LAND = v3(3, 0.35, -11);

  const cues = [
    { at: 300, run: () => { pistol.visible = true; playReloadClick('mag'); } },
    { at: 1100, run: () => playReloadClick('mag') },
    { at: 1800, run: () => playReloadClick('mag') },
    { at: 2400, run: () => { pistol.visible = false; playReloadClick('holster'); } },
    { at: 3000, run: () => { ak.visible = true; playReloadClick('draw'); } },
    { at: 3800, run: () => playReloadClick('mag') },
    { at: 4500, run: () => playReloadClick('mag') },
    { at: 5300, run: () => playBoltSlam() },
    { at: 6000, run: () => { ak.position.z = 0.3; } },
    { at: 9600, run: () => startWind() },
    { at: 11400, run: () => { parachute.visible = true; playParachuteOpen(); } },
    { at: 12600, run: () => { grenadeProp.visible = true; } },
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
    { at: 16500, run: () => { stopWind(); grenadeFlying = false; } },
    {
      at: 17200,
      run: () => {
        final?.classList.add('show');
        playEpicChord();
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
      out.yaw = 0.62;
      return;
    }
    if (t < 9300) {
      const p = segment(t, 6000, 9300);
      const midX = lerp(0, 3.2, p) * (1 - p);
      out.pos.set(midX, 65 + Math.abs(Math.sin(t / 130)) * 0.1, lerp(8, 6.6, p));
      out.yaw = Math.atan2(3.2 * (1 - 2 * p) || 0.001, -1.4);
      return;
    }
    if (t < 9900) {
      const p = segment(t, 9300, 9900);
      out.pos.set(0, 65.2 + Math.sin(p * Math.PI) * 2, lerp(6.6, 0, p));
      out.yaw = Math.PI;
      return;
    }
    if (t < 11400) {
      const p = (t - 9900) / 1500;
      out.pos.set(lerp(0, 1.5, p), lerp(66, 34, p * p), lerp(0, -7, p));
      out.yaw = Math.PI;
      return;
    }
    if (t < 16900) {
      const p = clamp01((t - 11400) / 5500);
      out.pos.set(lerp(1.5, 4, p), Math.max(3.2, 34 - 5.6 * ((t - 11400) / 1000)), lerp(-7, -13, p));
      out.yaw = Math.PI + (p - 0.5) * 0.4;
      return;
    }
    out.pos.set(4, 3.2, -13);
    out.yaw = Math.PI;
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

    if (grenadeFlying && grenadeMesh) {
      const p = clamp01((t - 14300) / 1500);
      tmpA.copy(playerRoot.position).add(v3(0, 1.4, 0));
      grenadeMesh.position.lerpVectors(tmpA, GRENADE_LAND, p);
      grenadeMesh.position.y += Math.sin(p * Math.PI) * 6;
      grenadeMesh.rotation.x += 0.22;
    }
    updateFx(t);

    let fov = 58;
    if (t < 3000) {
      const p = segment(t, 0, 3000);
      camPos.set(lerp(2.4, 1.7, p), lerp(66.8, 66.5, p), lerp(10.9, 10.3, p));
      camLook.set(0.15, 66.9, 8);
      fov = 54;
    } else if (t < 6000) {
      const p = segment(t, 3000, 6000);
      const angle = lerp(0.85, 2.15, p);
      camPos.set(Math.sin(angle) * 3.4, 66.35 + Math.sin(p * Math.PI) * 0.4, 8 + Math.cos(angle) * 3.4);
      camLook.set(0, 66.35, 8);
      fov = 50;
    } else if (t < 9300) {
      const p = segment(t, 6000, 9300);
      tmpA.set(lerp(4.2, -3.8, p), lerp(0.9, 1.5, p), lerp(2.6, -2.4, p));
      camPos.copy(playerRoot.position).add(tmpA);
      camLook.copy(playerRoot.position).add(tmpB.set(0, 1.2, 0));
      fov = 60;
    } else if (t < 11400) {
      const p = segment(t, 9300, 11400);
      tmpA.set(lerp(3.2, 2.2, p), lerp(2.6, 1.8, p), lerp(5.5, 4, p));
      camPos.copy(playerRoot.position).add(tmpA);
      camLook.copy(playerRoot.position);
      fov = 66;
    } else if (t < 14300) {
      const p = segment(t, 11400, 14300);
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
      camPos.set(4 + Math.sin(angle) * lerp(6.5, 7.6, p), 3.2 + lerp(1.6, 2.8, p), -13 + Math.cos(angle) * lerp(6.5, 7.6, p));
      camLook.set(4, 3.2 + 1.35, -13);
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
    stopWind();
    for (const effect of fx) scene.remove(effect.mesh);
    fx = [];
    if (grenadeMesh) scene.remove(grenadeMesh);
    grenadeMesh = null;
    scene.remove(pistol, ak, grenadeProp);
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
