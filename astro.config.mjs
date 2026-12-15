import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://pythonstb.github.io/website/
// Local `astro dev` also serves under /website/ because of the base below.
export default defineConfig({
  site: 'https://pythonstb.github.io',
  base: '/website/',
});
