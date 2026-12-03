<script lang="ts">
  import type { Project } from '../types/portfolio';

  let { projects }: { projects: readonly Project[] } = $props();
</script>

<div class="project-list">
  {#each projects as project (project.name)}
    <article class="project-list-item">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p class="tagline">{project.technologies}</p>
      {#if project.url}
        <a class="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
          Voir le projet ↗
        </a>
      {/if}
    </article>
  {/each}
</div>
