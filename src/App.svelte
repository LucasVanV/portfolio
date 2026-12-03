<script lang="ts">
  import Book from './components/Book.svelte';
  import EngravingDefinitions from './components/EngravingDefinitions.svelte';
  import { createSpreads } from './data/chapters';
  import { fullName, profile } from './data/profile';

  const spreads = createSpreads();
</script>

<EngravingDefinitions />
<div class="shell">
  <Book {spreads} />
  <footer class="footer">
    <span>© {profile.year} {fullName}</span><span>Portfolio inspiré des catalogues d'époque</span>
  </footer>
</div>
