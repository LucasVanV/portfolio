<script lang="ts">
  import { onMount, tick } from 'svelte';
  import type { Spread } from '../types/portfolio';
  import { fullName } from '../data/profile';
  import BookNavigation from './BookNavigation.svelte';
  import Cover from './Cover.svelte';
  import Page from './Page.svelte';
  import { destinationForKey } from '../lib/bookKeyboard';
  import { CLOSED, indexFromHash, isValidIndex, pushSpreadHash } from '../lib/bookNavigation';
  import { pageNumber, partNeighbours } from '../lib/bookPagination';
  import { shouldAnimateBook, waitForBookAnimation } from '../lib/bookTransition';

  const DEFAULT_TITLE = `${fullName} — Portfolio des travaux numériques`;

  let { spreads }: { spreads: readonly Spread[] } = $props();

  let current = $state(CLOSED);
  let busy = $state(false);
  let phase = $state<'idle' | 'opening' | 'closing'>('idle');
  let stage = $state<HTMLElement>();
  let pendingHash: string | undefined;

  const spread = $derived(current >= 0 ? spreads[current] : undefined);
  const parts = $derived(partNeighbours(spreads, current));

  $effect(() => {
    document.title = spread ? `${spread.chapter} — ${fullName}` : DEFAULT_TITLE;
  });

  async function paint(index: number): Promise<void> {
    current = index;
    await tick();
  }

  async function playCrossingAnimation(next: number): Promise<void> {
    phase = next === CLOSED ? 'closing' : 'opening';
    if (phase === 'opening') await paint(next);
    await tick();
    const book = stage?.querySelector<HTMLElement>('.book-shell');
    await waitForBookAnimation(book);
  }

  async function navigate(
    index: number,
    options: { history?: boolean; animate?: boolean; focus?: boolean } = {},
  ): Promise<void> {
    if (busy || index === current || !isValidIndex(index, spreads.length)) return;
    const { history = true, animate = true, focus = true } = options;
    busy = true;
    window.scrollTo({ top: 0, behavior: 'instant' });
    const crossing = (current === CLOSED) !== (index === CLOSED);
    try {
      if (crossing && animate && shouldAnimateBook()) {
        await playCrossingAnimation(index);
      }
      await paint(index);
    } finally {
      phase = 'idle';
      busy = false;
      await tick();
    }

    if (history && pendingHash === undefined) {
      pushSpreadHash(spreads, index);
    }
    if (focus) {
      stage
        ?.querySelector<HTMLElement>(index === CLOSED ? '.primary' : '.spread')
        ?.focus({ preventScroll: true });
    }
    if (pendingHash !== undefined) {
      const hash = pendingHash;
      pendingHash = undefined;
      void navigate(indexFromHash(spreads, hash), {
        history: false,
        animate: false,
        focus: false,
      });
    }
  }

  function readHash(): void {
    if (busy) {
      pendingHash = window.location.hash;
      return;
    }
    void navigate(indexFromHash(spreads, window.location.hash), {
      history: false,
      animate: false,
      focus: false,
    });
  }

  function navigateToSlug(slug: string): void {
    void navigate(indexFromHash(spreads, slug));
  }

  function handleKey(event: KeyboardEvent): void {
    if (busy) return;
    const destination = destinationForKey(event, current, spreads.length);
    if (destination === null) return;
    event.preventDefault();
    void navigate(destination);
  }

  onMount(() => {
    current = indexFromHash(spreads, window.location.hash);
  });
</script>

<svelte:window onkeydown={handleKey} onhashchange={readHash} onpopstate={readHash} />
<main class="stage" bind:this={stage}>
  <p class="sr-only" aria-live="polite" aria-atomic="true">
    {#if spread}Double page {current + 1} sur {spreads.length} : {spread.chapter}.{/if}
  </p>
  {#if current === CLOSED}
    <Cover onOpen={() => void navigate(0)} disabled={busy} />
  {:else if spread}
    <section
      class="book-shell"
      class:is-opening={phase === 'opening'}
      class:is-closing={phase === 'closing'}
      aria-label={phase === 'closing' ? 'Portfolio en fermeture' : 'Portfolio ouvert'}
    >
      <div class="book-viewport">
        <div class="book">
          <div
            class="spread"
            role="region"
            aria-label="Pages du portfolio"
            tabindex="-1"
            inert={busy}
          >
            <Page
              folio={spread.left}
              side="left"
              chapter={spread.chapter}
              number={pageNumber(current, 'left')}
              onNavigate={navigateToSlug}
            />
            <Page
              folio={spread.right}
              side="right"
              chapter={spread.chapter}
              number={pageNumber(current, 'right')}
              onNavigate={navigateToSlug}
            />
          </div>
        </div>
      </div>
      <BookNavigation
        {current}
        total={spreads.length}
        {busy}
        previousPart={parts.previous}
        nextPart={parts.next}
        onNavigate={(index) => void navigate(index)}
      />
    </section>
  {/if}
</main>
