import * as THREE from 'three';
import { createFirstPersonRig } from './animations.js';

// Tercera persona: órbita vertical de -25° (abajo) a +75° (arriba)
const PITCH_LIMIT = 1.309;
const PITCH_MIN = -0.436;

export function createVision({ camera, playerRoot, head, canvas, hooks = {} }) {
  camera.position.set(0, 1.62, -0.22);
  camera.rotation.set(0, 0, 0, 'YXZ');
  playerRoot.add(camera);
  if (head) head.visible = false;

  const yawObj = { yaw: 0, pitch: 0 };
  let locked = false;

  const rigHolder = createFirstPersonRig(camera, hooks.palette ?? null, hooks);
  const rig = rigHolder.rig;

  function applyLook() {
    yawObj.pitch = THREE.MathUtils.clamp(yawObj.pitch, PITCH_MIN, PITCH_LIMIT);
    camera.rotation.set(yawObj.pitch, yawObj.yaw, 0, 'YXZ');
  }

  function onMouseMove(event) {
    if (!locked) return;
    const sens = 0.0022 * (hooks.sensitivity ?? 1);
    yawObj.yaw -= event.movementX * sens;
    yawObj.pitch -= event.movementY * sens;
    applyLook();
    rigHolder.addSway(event.movementX, event.movementY);
  }

  function onPointerLockChange() {
    locked = document.pointerLockElement === canvas;
    if (hooks.onLockChange) hooks.onLockChange(locked);
  }

  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('pointerlockchange', onPointerLockChange);

  function requestLock() {
    if (document.pointerLockElement !== canvas) {
      try {
        canvas.requestPointerLock();
      } catch {}
    }
  }

  function exitLock() {
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  }

  function touchLook(dx, dy) {
    const sens = 0.006 * (hooks.sensitivity ?? 1);
    yawObj.yaw -= dx * sens;
    yawObj.pitch -= dy * sens;
    applyLook();
  }

  function update(dt, now) {
    rigHolder.update(dt, now);
  }

  function recoilKick(amount) {
    yawObj.pitch = THREE.MathUtils.clamp(yawObj.pitch + amount, PITCH_MIN, PITCH_LIMIT);
    applyLook();
  }

  return {
    vision: yawObj,
    rig: rigHolder,
    applyLook,
    recoilKick,
    requestLock,
    exitLock,
    isLocked: () => locked,
    touchLook,
    update,
    setPalette: (palette) => rigHolder.setPalette(palette),
    dispose() {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
    },
  };
}
