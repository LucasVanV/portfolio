<script lang="ts">
  import { ARTWORKS, artworkClassName, type Artwork } from '../lib/artworks';

  let { art, className = '' }: { art: Artwork; className?: string } = $props();

  const spec = $derived(ARTWORKS[art]);
</script>

{#if spec.kind === 'file'}
  <img
    src={spec.src}
    width={spec.width}
    height={spec.height}
    style:aspect-ratio={spec.ratio}
    class={artworkClassName(spec, className)}
    alt=""
    decoding="async"
  />
{:else}
  <svg class={className} viewBox={spec.viewBox} aria-hidden="true">
    <use href={`#${art}`} />
  </svg>
{/if}
