import * as THREE from 'three';
import { createFirstPersonRig } from './animations.js';

export function createVision({ camera, playerRoot, head, canvas }) {
  camera.position.set(0, 1.62, 0);
  playerRoot.add(camera);
  if (head) head.visible = false;
  const rig = createFirstPersonRig(camera);
  const baseFov = 76;
  let yaw = 0;
  let pitch = 0;
  let pointerLocked = false;
  let aimTarget = 0;
  let aimAmount = 0;
  let scopeActive = false;
  let lookVX = 0;
  let lookVY = 0;
  let swayX = 0;
  let swayY = 0;
  let sensitivity = 1;

  const onMouseMove = (event) => {
    if (!pointerLocked) return;
    yaw -= event.movementX * 0.0022 * sensitivity;
    pitch = THREE.MathUtils.clamp(pitch - event.movementY * 0.002 * sensitivity, -1.35, 1.35);
    lookVX += event.movementX;
    lookVY += event.movementY;
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
  };
  const onPointerChange = () => {
    pointerLocked = document.pointerLockElement === canvas;
  };
  const onCanvasClick = () => {
    if (!('ontouchstart' in window) && document.pointerLockElement !== canvas) {
      canvas.requestPointerLock();
    }
  };

  canvas.addEventListener('click', onCanvasClick);
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('pointerlockchange', onPointerChange);

  return {
    camera,
    rig,
    get yaw() { return yaw; },
    set yaw(value) {
      yaw = value;
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
    },
    lookBy(dx, dy) {
      yaw -= dx * 0.004 * sensitivity;
      pitch = THREE.MathUtils.clamp(pitch - dy * 0.004 * sensitivity, -1.35, 1.35);
      lookVX += dx * 2.5;
      lookVY += dy * 2.5;
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
    },
    get sensitivity() { return sensitivity; },
    set sensitivity(value) { sensitivity = Math.min(3, Math.max(0.2, Number(value) || 1)); },
    setAim(active) {
      aimTarget = active ? 1 : 0;
    },
    setScope(active) {
      scopeActive = Boolean(active);
    },
    getSway() {
      return { x: swayX, y: swayY };
    },
    updateView(dt, sprinting) {
      aimAmount += (aimTarget - aimAmount) * Math.min(1, dt * 10);
      const scopeAmount = scopeActive ? 1 : 0;
      const targetFov = baseFov - aimAmount * 24 - scopeAmount * 26 + (sprinting ? 5 : 0);
      if (Math.abs(camera.fov - targetFov) > 0.03) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 9);
        camera.updateProjectionMatrix();
      }
      swayX += (lookVX - swayX) * Math.min(1, dt * 14);
      swayY += (lookVY - swayY) * Math.min(1, dt * 14);
      lookVX *= Math.max(0, 1 - dt * 8);
      lookVY *= Math.max(0, 1 - dt * 8);
    },
    dispose() {
      canvas.removeEventListener('click', onCanvasClick);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerChange);
      if (document.pointerLockElement === canvas) document.exitPointerLock();
    },
  };
}
