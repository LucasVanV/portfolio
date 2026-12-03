import type { OrganizationId, Project } from '../types/portfolio';

/** Libellés affichés, indexés par identifiant stable. */
const ORGANIZATIONS = {
  sncf: 'SNCF Voyageurs',
  chu: 'Centre Hospitalier Le Quesnoy',
  ynov: 'Ynov',
  uphf: 'UPHF',
} as const satisfies Record<OrganizationId, string>;

export function organizationName(organization: OrganizationId): string {
  return ORGANIZATIONS[organization];
}

export function projectOrganization(project: Project): OrganizationId | undefined {
  return 'organization' in project ? project.organization : undefined;
}

/** Rattachement affiché d'un projet : organisation ou état d'avancement. */
export function projectAffiliation(project: Project): string {
  return 'organization' in project ? organizationName(project.organization) : project.state;
}
