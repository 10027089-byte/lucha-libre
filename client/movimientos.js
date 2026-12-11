export const SLIDE_DURATION = 650;
export const SLIDE_COOLDOWN = 2200;
export const SLIDE_SPEED = 9;
export const DASH_DURATION = 220;
export const DASH_COOLDOWN = 2500;
export const DASH_SPEED = 13;

export function createMovimientos() {
  return {
    slideUntil: 0,
    slideReadyAt: 0,
    dashUntil: 0,
    dashReadyAt: 0,
    dashDir: { x: 0, z: 0 },
  };
}

export function trySlide(mov, now, { grounded, sprinting }) {
  if (!grounded || now < mov.slideReadyAt) return false;
  mov.slideUntil = now + (sprinting ? SLIDE_DURATION : 380);
  mov.slideReadyAt = now + SLIDE_COOLDOWN;
  return true;
}

export function tryDash(mov, now, dirX = 0, dirZ = 0) {
  if (now < mov.dashReadyAt) return false;
  const len = Math.hypot(dirX, dirZ) || 1;
  mov.dashDir.x = dirX / len;
  mov.dashDir.z = dirZ / len;
  mov.dashUntil = now + DASH_DURATION;
  mov.dashReadyAt = now + DASH_COOLDOWN;
  return true;
}
