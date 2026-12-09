import * as THREE from 'three';
import { createFirstPersonRig } from './animations.js';

export function createVision({ camera, playerRoot, head, canvas }) {
  camera.position.set(0, 1.62, 0);
  playerRoot.add(camera);
  if (head) head.visible = false;
  const rig = createFirstPersonRig(camera);
  let yaw = 0;
  let pitch = 0;
  let pointerLocked = false;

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
    dispose() {
      canvas.removeEventListener('click', onCanvasClick);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerChange);
      if (document.pointerLockElement === canvas) document.exitPointerLock();
    },
  };
}