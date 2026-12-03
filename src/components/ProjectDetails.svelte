<script lang="ts">
  import { projectAffiliation } from '../data/organizations';
  import type { Project } from '../types/portfolio';
  import Artwork from './Artwork.svelte';

  let { project, contextLabel }: { project: Project; contextLabel: string } = $props();
</script>

<div class="feature-art"><Artwork art={project.art} /></div>
<p class="lead">{project.description}</p>
{#if project.details}<p>{project.details}</p>{/if}
<div class="project-details">
  <div class="label">Technologies</div>
  <p class="tagline">{project.technologies}</p>
  <div class="label">{contextLabel}</div>
  <p>{projectAffiliation(project)}</p>
  {#if project.url}
    <a class="project-link" href={project.url} target="_blank" rel="noopener noreferrer"
      >Voir le projet ↗</a
    >
  {/if}
</div>
