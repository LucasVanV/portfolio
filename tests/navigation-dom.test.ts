// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Book from '../src/components/Book.svelte';
import { createSpreads } from '../src/data/chapters';

const spreads = createSpreads();

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false }) as MediaQueryList),
  );
});

function button(label: string): HTMLButtonElement {
  const found = [...document.querySelectorAll('button')].find((node) =>
    node.textContent?.includes(label),
  );
  if (!found) throw new Error(`Bouton introuvable : ${label}`);
  return found as HTMLButtonElement;
}

async function settle(): Promise<void> {
  for (let i = 0; i < 5; i++) {
    await Promise.resolve();
    flushSync();
  }
}

describe('book navigation (DOM)', () => {
  it('reaches pages 7 and 8 through the next button', async () => {
    const target = document.getElementById('app');
    if (!target) throw new Error('missing root');
    const app = mount(Book, { target, props: { spreads } });
    flushSync();

    button('Ouvrir le portfolio').click();
    await settle();
    expect(document.body.textContent).toContain('Bienvenue');

    for (let step = 0; step < 3; step++) {
      const next = button('Page suivante');
      expect(next.disabled, `bouton suivant désactivé au tour ${step}`).toBe(false);
      next.click();
      await settle();
    }

    const folios = [...document.querySelectorAll('.page-num')].map((node) =>
      node.textContent?.trim(),
    );
    expect(folios).toEqual(['— 07 —', '— 08 —']);
    expect(document.body.textContent).toContain('Iridium Racing Team');
    expect(document.body.textContent).toContain('Track Day');
    unmount(app);
  });
});
