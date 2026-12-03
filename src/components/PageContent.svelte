<script lang="ts">
  import type { Folio } from '../types/portfolio';
  import Artwork from './Artwork.svelte';
  import ProjectDetails from './ProjectDetails.svelte';
  import ProjectList from './ProjectList.svelte';

  let {
    folio,
    onNavigate,
    titleId,
  }: { folio: Folio; onNavigate: (slug: string) => void; titleId: string } = $props();
</script>

{#if folio.label}<div class="label">{folio.label}</div>{/if}
{#if folio.title}<h2 class="folio-title" id={titleId}>{folio.title}</h2>{/if}
{#if folio.lead}<p class="lead">{folio.lead}</p>{/if}
{#each folio.blocks as block, index (index)}
  {#if block.kind === 'paragraph'}
    <p>{block.text}</p>
  {:else if block.kind === 'art'}
    <Artwork art={block.art} className="big-art" />
  {:else if block.kind === 'skill'}
    <div class="skill">
      <h3>{block.title}</h3>
      <p>{block.text}</p>
    </div>
  {:else if block.kind === 'notice'}
    <div class="notice">
      <div class="label">{block.title}</div>
      <p>{block.text}</p>
    </div>
  {:else if block.kind === 'index'}
    {#each block.entries as entry (entry.label)}
      <button class="index-entry" onclick={() => onNavigate(entry.slug)}>
        <strong>{entry.label}</strong><span class="dots"></span><small
          >{String(entry.page).padStart(2, '0')}</small
        >
      </button>
    {/each}
  {:else if block.kind === 'project'}
    <ProjectDetails project={block.project} contextLabel={block.contextLabel} />
  {:else if block.kind === 'project-list'}
    <ProjectList projects={block.projects} />
  {:else if block.kind === 'contacts'}
    {#each block.contacts as contact (contact.name)}
      <a
        class="contact-link"
        href={contact.href}
        target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
        rel="noopener noreferrer"
      >
        <b>{contact.name}</b><span>{contact.label}</span>
      </a>
    {/each}
  {/if}
{/each}
