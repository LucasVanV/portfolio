import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

/**
 * Configuration des tests uniquement.
 * Vitest s'exécute côté Node : la condition « browser » permet de monter les
 * composants Svelte 5 côté client dans les tests DOM, sans impacter le build.
 */
export default mergeConfig(
  viteConfig,
  defineConfig({
    resolve: { conditions: ['browser'] },
  }),
);
