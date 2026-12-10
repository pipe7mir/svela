export const MOTION_EASING = {
  smooth: [0.2, 0.8, 0.2, 1] as const,
  curtain: [0.76, 0, 0.24, 1] as const,
} as const;

export const MOTION_DURATION = {
  reveal: 0.75,
  revealDelay: 0.1,
  curtainHoldMs: 380,
  curtainOpen: 0.85,
} as const;

export const REVEAL_OFFSET_Y = 24;
export const CURTAIN_LOGO_SCALE = 1.12;
