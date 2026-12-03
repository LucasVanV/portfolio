import { describe, expect, it } from 'vitest';
import { createSpreads } from '../src/data/chapters';
import { indexEntries, pageNumber, partNeighbours } from '../src/lib/bookPagination';

describe('book pagination rules', () => {
  const spreads = createSpreads();

  it('numbers the left page odd and the right page even', () => {
    expect(pageNumber(0, 'left')).toBe(1);
    expect(pageNumber(0, 'right')).toBe(2);
    expect(pageNumber(7, 'left')).toBe(15);
    expect(pageNumber(7, 'right')).toBe(16);
  });

  it('lists one table-of-contents entry per chapter, pointing at its opening', () => {
    const entries = indexEntries(spreads);
    expect(entries.map((entry) => entry.label)).toEqual([
      'Projets personnels',
      'Compétences',
      'Expérience professionnelle',
      'Formation',
      'Contact',
    ]);
    for (const entry of entries) {
      const index = spreads.findIndex((spread) => spread.slug === entry.slug);
      expect(spreads[index]?.part).toBe(true);
      expect(entry.page).toBe(pageNumber(index, 'right'));
    }
  });

  it('finds the neighbouring chapter openings', () => {
    const firstChapter = spreads.findIndex((spread) => spread.slug === 'partie-projets');
    const secondChapter = spreads.findIndex((spread) => spread.slug === 'partie-competences');

    expect(partNeighbours(spreads, secondChapter)).toEqual({
      previous: firstChapter,
      next: spreads.findIndex((spread) => spread.slug === 'partie-parcours'),
    });
    expect(partNeighbours(spreads, firstChapter).previous).toBeUndefined();
    expect(partNeighbours(spreads, spreads.length - 1).next).toBeUndefined();
  });
});
