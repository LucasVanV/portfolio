import type { Artwork, Block, Folio, Project, Spread } from '../types/portfolio';
import { personalProjects } from './personalProjects';
import { schoolProjects } from './schoolProjects';
import { workProjects } from './workProjects';
import { profile } from './profile';
import { projectOrganization } from './organizations';
import { withTableOfContents } from '../lib/bookPagination';

const paragraph = (text: string): Block => ({ kind: 'paragraph', text });
const art = (artwork: Artwork): Block => ({ kind: 'art', art: artwork });
const skill = (title: string, text: string): Block => ({ kind: 'skill', title, text });
const projects = (items: readonly Project[]): Block => ({ kind: 'project-list', projects: items });
const folio = (label: string, title: string, blocks: Block[] = [], lead?: string): Folio => ({
  label,
  title,
  blocks,
  lead,
});

function blankFolio(layout: 'blank' = 'blank'): Folio {
  return { ...folio('', ''), layout };
}

function divider(
  slug: string,
  chapter: string,
  subtitle: string,
  artwork: Artwork = 'landscape',
): Spread {
  return {
    slug,
    chapter,
    part: true,
    left: blankFolio(),
    right: { ...folio('Partie', chapter, [art(artwork)], subtitle), layout: 'chapter-opening' },
  };
}

function projectFolio(project: Project, number: number): Folio {
  return folio(`Projet personnel - Nº ${String(number).padStart(2, '0')}`, project.name, [
    { kind: 'project', project, contextLabel: 'État du projet' },
  ]);
}

function personalSpreads(): Spread[] {
  const spreads: Spread[] = [];
  for (let offset = 0; offset < personalProjects.length; offset += 2) {
    const left = personalProjects[offset];
    if (!left) continue;
    const right = personalProjects[offset + 1];
    spreads.push({
      slug: offset === 0 ? 'projets' : `projets-${offset / 2 + 1}`,
      chapter: 'Projets personnels',
      left: projectFolio(left, offset + 1),
      right: right ? projectFolio(right, offset + 2) : blankFolio(),
    });
  }
  return spreads;
}

export function createSpreads(): Spread[] {
  const spreads: Spread[] = [
    {
      slug: 'sommaire',
      chapter: 'Sommaire',
      left: folio(
        'À l’attention du lecteur',
        'Bienvenue\ndans mon atelier.',
        [
          paragraph(
            'Je suis Lucas Van Vooren. Je développe des applications web et mobiles, conçois des architectures logicielles et expérimente autour de projets personnels.',
          ),
          art('landscape'),
          {
            kind: 'notice',
            title: 'Domaines',
            text: 'Développement web & mobile\nArchitecture logicielle - Infrastructure',
          },
        ],
        'Développeur fullstack.',
      ),
      right: folio('Répertoire général', 'Table des matières', [], 'Les rubriques du portfolio.'),
    },
    divider('partie-projets', 'Projets personnels', 'Réalisations et expérimentations.', 'cactus'),
    ...personalSpreads(),
    divider('partie-competences', 'Compétences', 'Langages, outils et méthodes.', 'babbage'),
    {
      slug: 'competences',
      chapter: 'Compétences',
      left: folio('Développement', 'Applications & backend', [
        skill('Frontend', 'JavaScript, TypeScript, Svelte, SvelteKit, HTML, CSS, Tailwind CSS.'),
        skill('Mobile', 'React Native, Expo, Android.'),
        skill('Backend', 'Java, Quarkus, Spring, API REST et microservices.'),
        skill('Données', 'PostgreSQL, MongoDB, SQL, conception de modèles de données.'),
      ]),
      right: folio('Infrastructure', 'Systèmes & méthodes', [
        skill('Conteneurs', 'Docker, Docker Swarm, Kubernetes, k3s.'),
        skill('CI/CD', 'Git, GitHub Actions, GitLab CI.'),
        skill('Administration', 'Linux, Debian, déploiement, configuration et suivi des services.'),
        skill('Qualité', 'Tests, débogage, maintenance corrective et évolutive, rétro-ingénierie.'),
      ]),
    },
    divider(
      'partie-parcours',
      'Expérience professionnelle',
      'Entreprises et réalisations.',
      'gare',
    ),
    {
      slug: 'parcours',
      chapter: 'Expérience professionnelle',
      left: folio(
        'Mars 2024 – 2026',
        'SNCF Voyageurs',
        [
          art('ter'),
          paragraph(
            'Entreprise de transport ferroviaire de voyageurs. Au sein du Cluster Ingénierie Nord, j’ai participé au développement d’outils internes liés à la maintenance et aux systèmes embarqués.',
          ),
          skill(
            'Stage de fin de BUT',
            'Mars à juin 2024 — développement d’un logiciel de diagnostic et d’aide à l’intervention ferroviaire.',
          ),
          skill(
            'Alternance fullstack',
            '2024 – 2026 — poursuite du développement et maintenance des outils métier.',
          ),
        ],
        'Stage puis alternance',
      ),
      right: folio('Réalisations', 'Projets ferroviaires', [
        projects(workProjects.filter((project) => projectOrganization(project) === 'sncf')),
      ]),
    },
    {
      slug: 'parcours-hopital',
      chapter: 'Expérience professionnelle',
      left: folio(
        'Janvier – mars 2023',
        'Centre Hospitalier Le Quesnoy',
        [
          art('caducee'),
          paragraph(
            'Établissement hospitalier du Quesnoy. Stage de deuxième année de BUT Informatique consacré au développement et à l’automatisation d’outils internes de gestion informatique.',
          ),
        ],
        'Stage de deuxième année de BUT',
      ),
      right: folio('Réalisations', 'Gestion informatique', [
        projects(workProjects.filter((project) => projectOrganization(project) === 'chu')),
      ]),
    },
    divider('partie-formation', 'Formation', 'Diplômes et projets étudiants.', 'diplome'),
    {
      slug: 'formation',
      chapter: 'Formation',
      left: folio('Ynov Lille', 'Mastère Expert en Développement Fullstack', [
        art('ynov'),
        paragraph(
          'Formation orientée conception d’applications web, architectures backend, développement fullstack et pratiques DevOps.',
        ),
        skill('Période', '2024 – 2026'),
      ]),
      right: folio('Réalisations', 'Projets de Mastère', [
        projects(schoolProjects.filter((project) => projectOrganization(project) === 'ynov')),
      ]),
    },
    {
      slug: 'formation-but',
      chapter: 'Formation',
      left: folio('UPHF - Campus de Maubeuge', 'BUT Informatique', [
        art('uphf'),
        paragraph(
          'Parcours Réalisation d’applications : programmation orientée objet, bases de données et développement logiciel.',
        ),
        skill('Période', '2021 – 2024'),
      ]),
      right: folio('Réalisations', 'Projets de BUT', [
        projects(schoolProjects.filter((project) => projectOrganization(project) === 'uphf')),
      ]),
    },
    divider('partie-contact', 'Contact', 'Correspondance.', 'correspondance'),
    {
      slug: 'contact',
      chapter: 'Contact',
      left: folio('Correspondance', 'Contact', [{ kind: 'contacts', contacts: profile.contacts }]),
      right: folio('Dernière page', 'Merci de votre visite.', [art('horizon')]),
    },
  ];

  return withTableOfContents(spreads);
}
