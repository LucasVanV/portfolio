import type { Project } from '../types/portfolio';

export const workProjects = [
  {
    art: 'train',
    name: 'Système d’intervention et de diagnostic',
    description:
      'Logiciel interne destiné aux équipes de maintenance ferroviaire. Contribution au backend et à l’analyse de données techniques.',
    technologies: 'Svelte - Electron - Analyse de données',
    organization: 'sncf',
  },
  {
    art: 'train',
    name: 'Paramétrage odométrique',
    description: 'Outil de configuration des données des systèmes de mesure embarqués.',
    technologies: 'Svelte - Electron - Configuration',
    organization: 'sncf',
  },
  {
    art: 'train',
    name: 'Draisy',
    description: 'Contribution à une interface conducteur pour les futurs trains Draisy.',
    technologies: 'Svelte - Electron - Interface embarquée',
    organization: 'sncf',
  },
  {
    art: 'code',
    name: 'Licence Matériel',
    description: 'Gestion des licences d’outils de maintenance et contrôle d’accès.',
    technologies: 'Svelte - Electron - Sécurité',
    organization: 'sncf',
  },
  {
    art: 'server',
    name: 'Outil de gestion interne',
    description:
      'Outil d’identification et de gestion des comptes Windows sensibles au centre hospitalier.',
    technologies: 'PHP - PowerShell - Administration système',
    organization: 'chu',
  },
] satisfies Project[];
