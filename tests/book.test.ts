import { describe, expect, it } from 'vitest';
import { createSpreads } from '../src/data/chapters';
import { projectAffiliation } from '../src/data/organizations';
import { CLOSED, hashFromIndex, indexFromHash, isValidIndex } from '../src/lib/bookNavigation';

describe('portfolio pagination', () => {
  const spreads = createSpreads();
  it('has 30 pages and unique slugs', () => {
    expect(spreads).toHaveLength(15);
    expect(new Set(spreads.map((spread) => spread.slug)).size).toBe(spreads.length);
  });
  it('has five chapter openings with an empty left page', () => {
    const parts = spreads.filter((spread) => spread.part);
    expect(parts).toHaveLength(5);
    for (const part of parts) {
      expect(part.left.layout).toBe('blank');
      expect(part.left.blocks).toHaveLength(0);
      expect(part.right.layout).toBe('chapter-opening');
    }
  });
  it('contains exactly the six requested personal projects in order', () => {
    const blocks = spreads.flatMap(({ left, right }) => [...left.blocks, ...right.blocks]);
    expect(
      blocks.flatMap((block) => (block.kind === 'project' ? [block.project.name] : [])),
    ).toEqual([
      'BillardLabs',
      'EvoluTir',
      'Iridium Racing Team',
      'Track Day',
      'The Hunter Classic Rebirth',
      'Personnalisation d’OpenProject',
    ]);
  });
  it('groups professional and academic projects by organization', () => {
    for (const [slug, organization, count] of [
      ['parcours', 'SNCF Voyageurs', 4],
      ['parcours-hopital', 'Centre Hospitalier Le Quesnoy', 1],
      ['formation', 'Ynov', 5],
      ['formation-but', 'UPHF', 3],
    ] as const) {
      const block = spreads.find((spread) => spread.slug === slug)?.right.blocks[0];
      if (block?.kind !== 'project-list') throw new Error(`Missing project list: ${slug}`);
      expect(block.projects).toHaveLength(count);
      expect(block.projects.every((project) => projectAffiliation(project) === organization)).toBe(
        true,
      );
    }
  });
  it('generates valid page numbers for the table of contents', () => {
    const index = spreads[0]?.right.blocks.find((block) => block.kind === 'index');
    if (!index) throw new Error('Missing table of contents');
    expect(index.entries).toHaveLength(5);
    for (const entry of index.entries) {
      const position = indexFromHash(spreads, entry.slug);
      expect(spreads[position]?.part).toBe(true);
      expect(position * 2 + 2).toBe(entry.page);
    }
  });
  it('round-trips navigation hashes', () => {
    for (let index = CLOSED; index < spreads.length; index++) {
      expect(indexFromHash(spreads, hashFromIndex(spreads, index))).toBe(index);
    }
    expect(isValidIndex(spreads.length, spreads.length)).toBe(false);
    expect(isValidIndex(-2, spreads.length)).toBe(false);
    expect(isValidIndex(0.5, spreads.length)).toBe(false);
  });
});
