import { CLOSED } from './bookNavigation';

/** Sous-ensemble d'un événement clavier, pour rester testable sans DOM. */
export interface KeyEventLike {
  key: string;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
}

/**
 * Destination demandée par une touche de navigation, ou `null` si la touche
 * n'est pas un raccourci du livre. Ne présume rien du rendu.
 */
export function destinationForKey(
  event: KeyEventLike,
  current: number,
  total: number,
): number | null {
  if (total === 0 || current === CLOSED) return null;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return null;

  switch (event.key) {
    case 'Escape':
      return CLOSED;
    case 'ArrowLeft':
      return Math.max(0, current - 1);
    case 'ArrowRight':
      return Math.min(total - 1, current + 1);
    case 'Home':
      return 0;
    case 'End':
      return total - 1;
    default:
      return null;
  }
}
