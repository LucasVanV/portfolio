import type { Artwork } from '../lib/artworks';

export type { Artwork };

/** Entreprises et établissements référencés par les projets. */
export type OrganizationId = 'sncf' | 'chu' | 'ynov' | 'uphf';

interface ProjectBase {
  art: Artwork;
  name: string;
  description: string;
  technologies: string;
  url?: string;
  details?: string;
}

/** Un projet est rattaché soit à une organisation, soit à un état d'avancement. */
export type Project = ProjectBase & ({ organization: OrganizationId } | { state: string });

export interface IndexEntry {
  label: string;
  slug: string;
  page: number;
}

export interface Contact {
  name: string;
  label: string;
  href: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  year: number;
  contacts: Contact[];
}

export type Block =
  | { kind: 'paragraph'; text: string }
  | { kind: 'art'; art: Artwork }
  | { kind: 'skill'; title: string; text: string }
  | { kind: 'notice'; title: string; text: string }
  | { kind: 'index'; entries: IndexEntry[] }
  | { kind: 'project'; project: Project; contextLabel: string }
  | { kind: 'project-list'; projects: readonly Project[] }
  | { kind: 'contacts'; contacts: readonly Contact[] };

export interface Folio {
  label: string;
  title: string;
  lead?: string;
  layout?: 'blank' | 'chapter-opening';
  blocks: Block[];
}

export interface Spread {
  slug: string;
  chapter: string;
  left: Folio;
  right: Folio;
  part?: boolean;
}
