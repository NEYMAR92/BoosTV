// @ts-check
import { defineConfig } from 'astro/config';

// Site publié sur le nom de domaine boostv.fr (GitHub Pages).
export default defineConfig({
  site: 'https://boostv.fr',
  // Anciennes adresses d'articles -> nouvelles adresses
  redirects: {
    '/fr/articles/pourquoi-les-clips-colores-font-du-bien': '/fr/articles/tion-wayne-l-afroswing-avant-la-drill/',
    '/en/articles/why-colourful-music-videos-feel-so-good': '/en/articles/tion-wayne-afroswing-before-drill/',
  },
});
