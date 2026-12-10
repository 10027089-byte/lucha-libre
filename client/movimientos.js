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
    slideDir: { x: 0, z: -1 },
    dashUntil: 0,
    dashReadyAt: 0,
    dashDir: { x: 0, z: -1 },
  };
}

export function trySlide(mov, now, { grounded, sprinting }) {
  if (!grounded || !sprinting) return false;
  if (now < mov.slideReadyAt || now < mov.slideUntil) return false;
  mov.slideUntil = now + SLIDE_DURATION;
  mov.slideReadyAt = now + SLIDE_COOLDOWN;
  return true;
}

export function tryDash(mov, now) {
  if (now < mov.dashReadyAt || now < mov.dashUntil) return false;
  mov.dashUntil = now + DASH_DURATION;
  mov.dashReadyAt = now + DASH_COOLDOWN;
  return true;
}
