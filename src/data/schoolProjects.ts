import type { Project } from '../types/portfolio';

export const schoolProjects = [
  {
    art: 'code',
    name: 'TireTrack',
    description:
      'POC de suivi des trains de pneus à partir d’un projet de réemploi du FACOM SCANDIAG® : traçabilité et historique d’usure.',
    technologies: 'SvelteKit - Tailwind CSS - IoT',
    organization: 'ynov',
    url: 'https://lucasvanv.github.io/TireTrack/',
  },
  {
    art: 'code',
    name: 'Dataterra',
    description: 'Visualisation de données communales de l’INSEE à destination des élus.',
    technologies: 'JavaScript - PostgreSQL - Analyse de données',
    organization: 'ynov',
  },
  {
    art: 'code',
    name: 'Eco-Crush',
    description: 'Jeu de tri des déchets inspiré de Candy Crush pour sensibiliser à l’écologie.',
    technologies: 'JavaScript - Hackathon',
    organization: 'ynov',
    url: 'https://lucasvanv.github.io/Eco-Crush/',
  },
  {
    art: 'mobile',
    name: 'ParkMEL',
    description:
      'Application mobile de visualisation des parkings de la Métropole Européenne de Lille.',
    technologies: 'Ionic - API publique - Géolocalisation',
    organization: 'ynov',
  },
  {
    art: 'mobile',
    name: 'Michel Sort d’où',
    description:
      'Blind test interactif avec diffusion en temps réel et votes depuis une application mobile.',
    technologies: 'React Native - Spotify - WebSockets',
    organization: 'ynov',
  },
  {
    art: 'code',
    name: '3DDY',
    description: 'Réseau social de partage de modèles 3D, incluant la conception d’un robot en 3D.',
    technologies: 'Android - Spring - 3D',
    organization: 'uphf',
    url: 'https://github.com/LucasVanV/3DDY',
  },
  {
    art: 'code',
    name: 'Marly Moove',
    description:
      'Site web de présentation et de gestion de contenus pour une association sportive.',
    technologies: 'PHP - PostgreSQL',
    organization: 'uphf',
  },
  {
    art: 'code',
    name: 'Robot Mineur',
    description:
      'Jeu de robots autonomes collectant et transportant des ressources sur une grille.',
    technologies: 'Java - JavaFX',
    organization: 'uphf',
  },
] satisfies Project[];
