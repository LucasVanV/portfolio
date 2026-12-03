import { describe, expect, it } from 'vitest';
import { ARTWORKS, artworkClassName, type Artwork } from '../src/lib/artworks';
import { destinationForKey, type KeyEventLike } from '../src/lib/bookKeyboard';
import { CLOSED } from '../src/lib/bookNavigation';

const artworks = Object.keys(ARTWORKS) as Artwork[];
function keyEvent(overrides: Partial<KeyEventLike> = {}): KeyEventLike {
  return {
    key: 'ArrowRight',
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    ...overrides,
  };
}

describe('artwork registry', () => {
  it('resolves every artwork to a usable specification', () => {
    expect(artworks.length).toBeGreaterThan(0);
    for (const art of artworks) {
      const spec = ARTWORKS[art];
      if (spec.kind === 'file') {
        // Vite peut servir un asset en URL ou l'inliner en data URI selon sa taille.
        expect(spec.src, art).toMatch(/^(data:image\/|.*\.(svg|webp|png|jpe?g)$)/);
        expect(spec.width, art).toBeGreaterThan(0);
        expect(spec.height, art).toBeGreaterThan(0);
        expect(spec.ratio, art).toMatch(/^[\d.]+( \/ [\d.]+)?$/);
      } else {
        expect(spec.viewBox, art).toMatch(/^-?[\d.]+ -?[\d.]+ [\d.]+ [\d.]+$/);
      }
    }
  });

  it('derives a layout class without knowing the image', () => {
    expect(artworkClassName(ARTWORKS.babbage, 'big-art')).toBe('big-art art-chapter');
    expect(artworkClassName(ARTWORKS.hunter)).toBe('art-photo artwork-hunter');
    expect(artworkClassName(ARTWORKS.ornament, 'flourish')).toBe('flourish');
  });
});

describe('keyboard paging', () => {
  it('maps keys to destinations, ignoring modified key presses', () => {
    expect(destinationForKey(keyEvent(), 3, 15)).toBe(4);
    expect(destinationForKey(keyEvent({ key: 'ArrowLeft' }), 0, 15)).toBe(0);
    expect(destinationForKey(keyEvent({ key: 'Home' }), 6, 15)).toBe(0);
    expect(destinationForKey(keyEvent({ key: 'End' }), 6, 15)).toBe(14);
    expect(destinationForKey(keyEvent({ key: 'Escape' }), 6, 15)).toBe(CLOSED);
    expect(destinationForKey(keyEvent({ shiftKey: true }), 3, 15)).toBeNull();
    expect(destinationForKey(keyEvent({ key: 'a' }), 3, 15)).toBeNull();
    expect(destinationForKey(keyEvent(), CLOSED, 15)).toBeNull();
  });
});
