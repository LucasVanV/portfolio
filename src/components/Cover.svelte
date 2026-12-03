<script lang="ts">
  import { fullName, profile } from '../data/profile';
  import Artwork from './Artwork.svelte';

  let { onOpen, disabled }: { onOpen: () => void; disabled: boolean } = $props();
</script>

<section class="cover-scene" aria-label="Couverture du portfolio">
  <div class="intro">
    <div class="eyebrow">Une collection de travaux &amp; d'inventions</div>
    <h1>Le numérique,<br />à l'ancienne.</h1>
    <p>
      Développeur fullstack, curieux de nature et constructeur de projets. Feuilletez mon portfolio
      pour découvrir ce que je fabrique.
    </p>
    <button class="primary" onclick={onOpen} {disabled}
      >Ouvrir le portfolio <span aria-hidden="true">⟶</span></button
    >
    <div class="rule"></div>
    <small>Applications - Systèmes - Expérimentations<br />Conçu dans le Nord de la France.</small>
  </div>
  <button
    class="cover"
    onclick={onOpen}
    {disabled}
    aria-label={`Ouvrir le portfolio de ${fullName}`}
  >
    <div class="cover-inner">
      <div class="cover-top">La collection originale</div>
      <Artwork art="ornament" className="flourish" />
      <div class="cover-name">{profile.firstName}<span>{profile.lastName}</span></div>
      <div class="cover-amp">— Développeur &amp; créateur —</div>
      <div class="cover-title">Portfolio</div>
      <div class="cover-sub">Des travaux, ouvrages &amp; inventions numériques</div>
      <Artwork art="landscape" className="engraving" />
      <div class="cover-year">{profile.year}</div>
      <div class="cover-bottom">Explorez les réalisations • Tournez la page</div>
    </div>
  </button>
</section>
