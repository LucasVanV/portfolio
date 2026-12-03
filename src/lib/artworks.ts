import cactusEngraving from '../assets/illustrations/cactus-gravure.svg';
import iridiumEngraving from '../assets/illustrations/iridium-gravure.svg';
import openprojectEngraving from '../assets/illustrations/openproject-gravure.svg';
import babbageEngraving from '../assets/illustrations/babbage-gravure.webp';
import gareEngraving from '../assets/illustrations/gare-gravure.webp';
import caduceeEngraving from '../assets/illustrations/caducee-gravure.svg';
import diplomeEngraving from '../assets/illustrations/diplome-gravure.svg';
import terEngraving from '../assets/illustrations/ter-gravure.svg';
import ynovEngraving from '../assets/illustrations/ynov-gravure.svg';
import uphfEngraving from '../assets/illustrations/uphf-gravure.svg';
import correspondanceEngraving from '../assets/illustrations/contact-gravure.svg';
import horizonEngraving from '../assets/illustrations/train-horizon-gravure.webp';
import trackdayPhoto from '../assets/illustrations/trackday-vintage.webp';
import hunterPhoto from '../assets/illustrations/the-hunter-vintage.webp';

/**
 * Mise en page d'une illustration. Une variante = une règle CSS partagée
 * (`.art-<layout>`), jamais une règle par image.
 */
export type ArtworkLayout =
  | 'chapter' // grande gravure d'une page de garde
  | 'compact' // gravure portrait compacte d'une page de garde
  | 'page' // illustration de corps de page
  | 'logo' // logo panoramique pleine largeur
  | 'closing' // planche de fin d'ouvrage
  | 'feature' // gravure de fiche projet, contenue dans son cadre
  | 'photo'; // photographie de fiche projet, hauteur libre

interface FileArtworkSpec {
  kind: 'file';
  src: string;
  /** Dimensions intrinsèques : évitent tout décalage de mise en page (CLS). */
  width: number;
  height: number;
  /** Ratio servi au CSS via `aspect-ratio`, source unique de vérité. */
  ratio: string;
  layout: ArtworkLayout;
  /** Classe supplémentaire lorsqu'un visuel a un cadrage spécifique. */
  extraClass?: string;
}

interface SymbolArtworkSpec {
  kind: 'symbol';
  viewBox: string;
}

export type ArtworkSpec = FileArtworkSpec | SymbolArtworkSpec;

/**
 * Registre unique des illustrations du portfolio.
 * Ajouter une image = une entrée ici + le fichier dans `src/assets/illustrations`.
 * Aucun composant ni feuille de style n'a besoin d'être modifié.
 */
export const ARTWORKS = {
  ornament: { kind: 'symbol', viewBox: '0 0 360 28' },
  landscape: { kind: 'symbol', viewBox: '0 0 420 150' },
  billiard: { kind: 'symbol', viewBox: '0 0 100 100' },
  mobile: { kind: 'symbol', viewBox: '0 0 100 100' },
  server: { kind: 'symbol', viewBox: '0 0 100 100' },
  code: { kind: 'symbol', viewBox: '0 0 100 100' },
  train: { kind: 'symbol', viewBox: '0 0 100 100' },

  cactus: {
    kind: 'file',
    src: cactusEngraving,
    width: 360,
    height: 508,
    ratio: '360 / 508',
    layout: 'compact',
  },
  iridium: {
    kind: 'file',
    src: iridiumEngraving,
    width: 540,
    height: 446,
    ratio: '540 / 446',
    layout: 'feature',
  },
  openproject: {
    kind: 'file',
    src: openprojectEngraving,
    width: 24,
    height: 24,
    ratio: '1',
    layout: 'feature',
  },
  babbage: {
    kind: 'file',
    src: babbageEngraving,
    width: 600,
    height: 600,
    ratio: '1',
    layout: 'chapter',
  },
  gare: {
    kind: 'file',
    src: gareEngraving,
    width: 600,
    height: 401,
    ratio: '600 / 401',
    layout: 'chapter',
  },
  diplome: {
    kind: 'file',
    src: diplomeEngraving,
    width: 360,
    height: 245,
    ratio: '360 / 245',
    layout: 'chapter',
  },
  correspondance: {
    kind: 'file',
    src: correspondanceEngraving,
    width: 390,
    height: 245,
    ratio: '390 / 245',
    layout: 'chapter',
  },
  caducee: {
    kind: 'file',
    src: caduceeEngraving,
    width: 180,
    height: 220,
    ratio: '180 / 220',
    layout: 'page',
  },
  ter: {
    kind: 'file',
    src: terEngraving,
    width: 480,
    height: 245,
    ratio: '480 / 245',
    layout: 'page',
  },
  ynov: {
    kind: 'file',
    src: ynovEngraving,
    width: 130,
    height: 51,
    ratio: '130 / 51',
    layout: 'logo',
  },
  uphf: {
    kind: 'file',
    src: uphfEngraving,
    width: 114,
    height: 49,
    ratio: '114 / 49',
    layout: 'logo',
  },
  horizon: {
    kind: 'file',
    src: horizonEngraving,
    width: 639,
    height: 790,
    ratio: '639 / 790',
    layout: 'closing',
  },
  trackday: {
    kind: 'file',
    src: trackdayPhoto,
    width: 1040,
    height: 390,
    ratio: '1040 / 390',
    layout: 'photo',
  },
  hunter: {
    kind: 'file',
    src: hunterPhoto,
    width: 800,
    height: 388,
    ratio: '800 / 388',
    layout: 'photo',
    extraClass: 'artwork-hunter',
  },
} as const satisfies Record<string, ArtworkSpec>;

export type Artwork = keyof typeof ARTWORKS;

/** Classes d'une illustration : classes d'appel + variante de mise en page. */
export function artworkClassName(spec: ArtworkSpec, extra = ''): string {
  const classes = extra ? extra.split(' ') : [];
  if (spec.kind === 'file') {
    classes.push(`art-${spec.layout}`);
    if (spec.extraClass) classes.push(spec.extraClass);
  }
  return classes.join(' ');
}
