import type { Project } from '../types/portfolio';

export const personalProjects = [
  {
    art: 'billiard',
    name: 'BillardLabs',
    description:
      'Billard connecté : suivi des parties, statistiques des joueurs et interaction avec les tables.',
    technologies: 'React Native - PostgreSQL - Quarkus - MQTT - C',
    state: 'Prototype / projet en développement',
    url: 'https://billard-labs.com',
    details: 'Architecture reliant application mobile, services backend et matériel embarqué.',
  },
  {
    art: 'mobile',
    name: 'EvoluTir',
    description:
      'Application mobile de suivi du tir sportif : historique des séances, statistiques et analyse photographique des cartons.',
    technologies: 'React Native - Expo - TypeScript',
    state: 'Prototype fonctionnel',
    details:
      'Détection des impacts par traitement d’image, correction de perspective et visualisation des résultats.',
  },
  {
    art: 'iridium',
    name: 'Iridium Racing Team',
    description:
      'Site vitrine présentant une équipe de simracing, ses disciplines, ses membres et sa communauté.',
    technologies: 'SvelteKit - Tailwind CSS - UI/UX',
    state: 'En ligne',
    url: 'https://iridium-racing-team.com',
    details: 'Présentation de l’identité de l’équipe et accès à sa communauté Discord.',
  },
  {
    art: 'trackday',
    name: 'Track Day',
    description:
      'Chronométrage sur circuit et comparaison de performances entre véhicules similaires.',
    technologies: 'React Native - MongoDB - Géolocalisation',
    state: 'MVP',
    details: 'Analyse des tracés et suivi des sessions ; analyse assistée par IA envisagée.',
  },
  {
    art: 'hunter',
    name: 'The Hunter Classic Rebirth',
    description:
      'Projet de conservation du jeu vidéo : étude et rétro-ingénierie des protocoles d’un jeu dont les serveurs officiels ont fermé.',
    technologies: 'Analyse de protocoles - Backend - Reverse engineering',
    state: 'En développement',
    details: 'Étude du comportement du client et documentation des échanges avec le serveur.',
  },
  {
    art: 'openproject',
    name: 'Personnalisation d’OpenProject',
    description:
      'Adaptation d’OpenProject pour la gestion de projets : configuration des types de tâches, formulaires et personnalisation de l’interface.',
    technologies: 'Ruby on Rails - Docker - OpenProject',
    state: 'En développement',
    details:
      'Étude du code source et adaptation de l’outil aux besoins de gestion de projets personnels.',
  },
] satisfies Project[];
