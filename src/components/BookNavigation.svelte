<script lang="ts">
  import { CLOSED } from '../lib/bookNavigation';

  let {
    current,
    total,
    busy,
    previousPart,
    nextPart,
    onNavigate,
  }: {
    current: number;
    total: number;
    busy: boolean;
    previousPart?: number;
    nextPart?: number;
    onNavigate: (index: number) => void;
  } = $props();
</script>

<nav class="book-controls" aria-label="Navigation du portfolio">
  <div class="page-controls">
    <button
      class="nav-button"
      disabled={busy || current === 0}
      onclick={() => onNavigate(current - 1)}>← Page précédente</button
    >
    <button
      class="nav-button"
      disabled={busy || previousPart === undefined}
      onclick={() => onNavigate(previousPart ?? current)}>← Catégorie précédente</button
    >
  </div>
  <div class="center-controls">
    <button class="nav-button" disabled={busy || current === 0} onclick={() => onNavigate(0)}
      >Retour au sommaire</button
    >
    <button class="nav-button" disabled={busy} onclick={() => onNavigate(CLOSED)}
      >Fermer le Portfolio</button
    >
  </div>
  <div class="page-controls end">
    <button
      class="nav-button"
      disabled={busy || nextPart === undefined}
      onclick={() => onNavigate(nextPart ?? current)}>Catégorie suivante →</button
    >
    <button
      class="nav-button"
      disabled={busy || current === total - 1}
      onclick={() => onNavigate(current + 1)}>Page suivante →</button
    >
  </div>
</nav>
