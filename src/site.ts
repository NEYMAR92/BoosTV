// Réglages généraux. Les comptes Instagram, emails et autres réseaux se modifient
// dans src/settings.json (ou depuis l'admin Pages CMS → "Réglages du site").
import settings from './settings.json';

export type Contact = { label: string; instagram?: string; email?: string };

export const SITE = {
  name: 'BoosTV',
  // Phrase d'accroche (grand titre de la page d'accueil)
  tagline: {
    fr: 'Ton média boosté pour découvrir la musique et les cultures au-delà des frontières',
    en: 'Your digital media outlet boosting music and culture beyond borders',
  },
  // Slogan (petite étiquette au-dessus du titre + pied de page)
  slogan: 'Get informed or keep trying',
  // Comptes officiels par pays (Instagram sans le @)
  contacts: (settings.contacts ?? []) as Contact[],
  socials: { tiktok: settings.tiktok, x: settings.x, youtube: settings.youtube },
};

export const instaUrl = (handle: string) => `https://www.instagram.com/${handle.replace(/^@/, '')}/`;
