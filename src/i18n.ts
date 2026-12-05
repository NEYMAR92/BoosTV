import { getCollection, type CollectionEntry } from 'astro:content';

export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export type Category = 'musique' | 'culture' | 'lifestyle';
export const CATEGORIES: Category[] = ['musique', 'culture', 'lifestyle'];

export const catSlug: Record<Lang, Record<Category, string>> = {
  fr: { musique: 'musique', culture: 'culture', lifestyle: 'lifestyle' },
  en: { musique: 'music', culture: 'culture', lifestyle: 'lifestyle' },
};
export const catLabel: Record<Lang, Record<Category, string>> = {
  fr: { musique: 'Musique', culture: 'Culture', lifestyle: 'Lifestyle' },
  en: { musique: 'Music', culture: 'Culture', lifestyle: 'Lifestyle' },
};
export const catColor: Record<Category, string> = {
  musique: 'var(--peach)',
  culture: 'var(--lavender)',
  lifestyle: 'var(--mint)',
};

export const t = {
  fr: {
    latest: 'Les dernières news',
    featured: 'À la une',
    readMore: 'Lire',
    seeAll: 'Tout voir',
    home: 'Accueil',
    about: 'À propos',
    search: 'Rechercher',
    searchPlaceholder: 'Un artiste, un album, un sujet…',
    noResults: 'Aucun résultat',
    by: 'Par',
    related: 'À lire aussi',
    minRead: 'min de lecture',
    rights: 'Tous droits réservés.',
    empty: 'Aucun article pour le moment — reviens vite !',
    notFound: 'Cette page a pris la vague… et a disparu.',
    backHome: "Retour à l'accueil",
    switchLang: 'English',
    share: 'Partager',
    contact: 'Nous contacter',
    contactIntro: 'Une info, un projet, un artiste à nous faire découvrir ? Écris-nous ou envoie-nous un message sur Instagram.',
  },
  en: {
    latest: 'Latest news',
    featured: 'Featured',
    readMore: 'Read',
    seeAll: 'See all',
    home: 'Home',
    about: 'About',
    search: 'Search',
    searchPlaceholder: 'An artist, an album, a topic…',
    noResults: 'No results',
    by: 'By',
    related: 'Read next',
    minRead: 'min read',
    rights: 'All rights reserved.',
    empty: 'No articles yet — come back soon!',
    notFound: 'This page caught a wave… and vanished.',
    backHome: 'Back to home',
    switchLang: 'Français',
    share: 'Share',
    contact: 'Contact us',
    contactIntro: 'News, a project, an artist we should discover? Email us or send us a message on Instagram.',
  },
} satisfies Record<Lang, Record<string, string>>;

/** Lien qui tient compte du sous-dossier GitHub Pages */
export const u = (path = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

export type Article = CollectionEntry<'articles'>;
export const articleLang = (a: Article) => a.id.split('/')[0] as Lang;
export const articleSlug = (a: Article) => a.id.split('/').slice(1).join('/');
export const articleUrl = (a: Article) => u(`${articleLang(a)}/articles/${articleSlug(a)}/`);

export async function getArticles(lang: Lang) {
  const all = await getCollection('articles', (a) => articleLang(a) === lang && !a.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
