/** Module-level shared scroll signals, read inside animation loops without re-rendering. */
export const scrollState = {
  /** 0 → 1 progress through the home hero's pinned scroll range. */
  hero: 0,
  /** 0 → 1 progress of the camera journey through the VYRON world. */
  world: 0,
  /** Lenis velocity (px/frame), 0 when native scrolling. */
  velocity: 0,
};
