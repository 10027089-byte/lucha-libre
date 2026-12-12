export const SLIDE_DURATION = 650;
export const SLIDE_COOLDOWN = 2200;
export const SLIDE_SPEED = 9;

export function createMovimientos() {
  return {
    slideUntil: 0,
    slideReadyAt: 0,
  };
}

export function trySlide(mov, now, { grounded, sprinting }) {
  if (!grounded || now < mov.slideReadyAt) return false;
  mov.slideUntil = now + (sprinting ? SLIDE_DURATION : 380);
  mov.slideReadyAt = now + SLIDE_COOLDOWN;
  return true;
}
