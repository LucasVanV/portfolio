import type { Spread } from '../types/portfolio';

/** Index représentant le portfolio fermé (la couverture). */
export const CLOSED = -1;

export function indexFromHash(spreads: readonly Spread[], hash: string): number {
  const slug = hash.replace(/^#/, '');
  return spreads.findIndex((spread) => spread.slug === slug);
}

export function hashFromIndex(spreads: readonly Spread[], index: number): string {
  return `#${spreads[index]?.slug ?? 'couverture'}`;
}

export function isValidIndex(index: number, total: number): boolean {
  return Number.isInteger(index) && index >= CLOSED && index < total;
}

/** Écrit la double page courante dans l'URL, sans rechargement. */
export function pushSpreadHash(spreads: readonly Spread[], index: number): void {
  const hash = hashFromIndex(spreads, index);
  if (window.location.hash !== hash) {
    window.history.pushState(null, '', hash);
  }
}
