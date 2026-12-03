<script lang="ts">
  import type { Folio } from '../types/portfolio';
  import { fullName } from '../data/profile';
  import PageContent from './PageContent.svelte';

  let {
    folio,
    side,
    chapter,
    number,
    onNavigate,
  }: {
    folio: Folio;
    side: 'left' | 'right';
    chapter: string;
    number: number;
    onNavigate: (slug: string) => void;
  } = $props();

  const titleId = $derived(`folio-title-${number}`);
  const labelled = $derived(folio.layout !== 'blank' && folio.title !== '');
</script>

<section
  class={`page ${side}`}
  class:blank={folio.layout === 'blank'}
  class:chapter-opening={folio.layout === 'chapter-opening'}
  aria-labelledby={labelled ? titleId : undefined}
  aria-label={folio.layout !== 'blank' && !labelled ? chapter : undefined}
>
  {#if folio.layout !== 'blank'}
    <header class="page-head"><span>{fullName}</span><span>{chapter}</span></header>
    <div class="page-body">
      {#key number}
        <div class="page-content"><PageContent {folio} {onNavigate} {titleId} /></div>
      {/key}
    </div>
    <footer class="page-num"><span>— {String(number).padStart(2, '0')} —</span></footer>
  {/if}
</section>
