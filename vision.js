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

  const onMouseMove = (event) => {
    if (!pointerLocked) return;
    yaw -= event.movementX * 0.0022;
    pitch = THREE.MathUtils.clamp(pitch - event.movementY * 0.002, -1.35, 1.35);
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
      yaw -= dx * 0.004;
      pitch = THREE.MathUtils.clamp(pitch - dy * 0.004, -1.35, 1.35);
      camera.rotation.set(pitch, yaw, 0, 'YXZ');
    },
    setAim(active) {
      aimTarget = active ? 1 : 0;
    },
    updateView(dt, sprinting) {
      aimAmount += (aimTarget - aimAmount) * Math.min(1, dt * 10);
      const targetFov = baseFov - aimAmount * 24 + (sprinting ? 5 : 0);
      if (Math.abs(camera.fov - targetFov) > 0.03) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 9);
        camera.updateProjectionMatrix();
      }
    },
    dispose() {
      canvas.removeEventListener('click', onCanvasClick);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerChange);
      if (document.pointerLockElement === canvas) document.exitPointerLock();
    },
  };
}