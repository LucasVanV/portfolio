import { describe, expect, it } from 'vitest';
import { canAnimateBook } from '../src/lib/bookTransition';

describe('book transitions', () => {
  it('animates only when motion is allowed and Web Animations exist', () => {
    expect(canAnimateBook({ reducedMotion: false, supportsWebAnimations: true })).toBe(true);
    expect(canAnimateBook({ reducedMotion: true, supportsWebAnimations: true })).toBe(false);
    expect(canAnimateBook({ reducedMotion: false, supportsWebAnimations: false })).toBe(false);
  });
});
