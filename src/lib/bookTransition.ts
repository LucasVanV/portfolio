/** Durée du glissement du livre, partagée par le CSS et le JS. */
export const BOOK_SLIDE_MS = 480;

const TRANSITION_TIMEOUT_MS = BOOK_SLIDE_MS + 150;

export interface MotionCapabilities {
  reducedMotion: boolean;
  supportsWebAnimations: boolean;
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/** Décision pure, testable sans navigateur. */
export function canAnimateBook({
  reducedMotion,
  supportsWebAnimations,
}: MotionCapabilities): boolean {
  return !reducedMotion && supportsWebAnimations;
}

export function shouldAnimateBook(): boolean {
  if (typeof window === 'undefined') return false;
  return canAnimateBook({
    reducedMotion: window.matchMedia(REDUCED_MOTION_QUERY).matches,
    supportsWebAnimations:
      typeof Element !== 'undefined' && typeof Element.prototype.getAnimations === 'function',
  });
}

/** Attend la fin des animations CSS du livre, avec un garde-fou de durée. */
export async function waitForBookAnimation(root: Element | null | undefined): Promise<void> {
  const animations = root?.getAnimations() ?? [];
  if (!animations.length) return;
  await Promise.race([
    Promise.allSettled(animations.map((animation) => animation.finished)),
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, TRANSITION_TIMEOUT_MS);
    }),
  ]);
}
