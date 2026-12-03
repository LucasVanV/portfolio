import type { IndexEntry, Spread } from '../types/portfolio';

export type PageSide = 'left' | 'right';

/** Numéro de page imprimé : la page gauche d'une double page est impaire. */
export function pageNumber(index: number, side: PageSide): number {
  return index * 2 + (side === 'left' ? 1 : 2);
}

/** Positions des doubles pages de garde (une par chapitre). */
function partIndices(spreads: readonly Spread[]): number[] {
  return spreads.flatMap((spread, index) => (spread.part ? [index] : []));
}

export interface PartNeighbours {
  previous?: number;
  next?: number;
}

export function partNeighbours(spreads: readonly Spread[], current: number): PartNeighbours {
  const indices = partIndices(spreads);
  const previous = indices.filter((index) => index < current).at(-1);
  const next = indices.find((index) => index > current);
  return { previous, next };
}

/** Entrées du sommaire, calculées depuis la composition réelle du livre. */
export function indexEntries(spreads: readonly Spread[]): IndexEntry[] {
  return spreads.flatMap((spread, index) =>
    spread.part
      ? [{ slug: spread.slug, label: spread.chapter, page: pageNumber(index, 'right') }]
      : [],
  );
}

/** Ajoute le sommaire à la première double page sans muter la composition. */
export function withTableOfContents(spreads: readonly Spread[]): Spread[] {
  const [first, ...rest] = spreads;
  if (!first) return [];
  return [
    {
      ...first,
      right: {
        ...first.right,
        blocks: [...first.right.blocks, { kind: 'index', entries: indexEntries(spreads) }],
      },
    },
    ...rest,
  ];
}
