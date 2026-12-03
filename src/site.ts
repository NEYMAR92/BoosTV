// Réglages généraux. Les réseaux sociaux et l'email se modifient dans
// src/settings.json (ou depuis l'admin Pages CMS → "Réglages du site").
import settings from './settings.json';

export const SITE = {
  name: 'Local Waves',
  tagline: { fr: 'Get informed or keep trying', en: 'Get informed or keep trying' },
  socials: { instagram: settings.instagram, tiktok: settings.tiktok, x: settings.x, youtube: settings.youtube },
  email: settings.email,
};
