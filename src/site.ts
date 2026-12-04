// Réglages généraux. Les réseaux sociaux et l'email se modifient dans
// src/settings.json (ou depuis l'admin Pages CMS → "Réglages du site").
import settings from './settings.json';

export const SITE = {
  name: 'BoosTV',
  // Phrase d'accroche (grand titre de la page d'accueil)
  tagline: {
    fr: 'Ton média boosté pour découvrir la musique et les cultures au-delà des frontières',
    en: 'Your boosted media to discover music and cultures beyond borders',
  },
  // Slogan (petite étiquette au-dessus du titre + pied de page)
  slogan: 'Get informed or keep trying',
  socials: { instagram: settings.instagram, tiktok: settings.tiktok, x: settings.x, youtube: settings.youtube },
  email: settings.email,
};
