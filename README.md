# BoosTV

> Ton média boosté pour découvrir la musique et les cultures au-delà des frontières.
>
> *Get informed or keep trying.*

Média urbain bilingue (FR/EN) : Musique, Culture, Lifestyle. Site construit avec [Astro](https://astro.build) et hébergé gratuitement sur GitHub Pages.

## Écrire un article (sans coder)

1. Va sur **https://app.pagescms.org** et connecte-toi avec GitHub.
2. Ouvre le dépôt `local-waves`.
3. Choisis **🇫🇷 Articles (Français)** ou **🇬🇧 Articles (English)**, puis **Ajouter**.
4. Remplis le titre, le chapô, la catégorie, l'image, puis le texte, et enregistre.
5. Le site se met à jour tout seul en 1 à 2 minutes.

**Relier un article FR à sa version EN** : mets la même *clé de traduction* (ex. `album-xyz`) dans les deux versions. Le bouton FR/EN de l'article mènera alors directement à la traduction.

**Réseaux sociaux** : menu « ⚙️ Réglages du site », colle tes liens. Ils apparaissent dans le pied de page.

**Vidéo YouTube dans un article** : colle le code d'intégration `<iframe …>` fourni par YouTube (bouton Partager → Intégrer).

## Mise en ligne (une seule fois)

Sur GitHub : **Settings → Pages → Source : GitHub Actions**.
Le site sera visible sur `https://neymar92.github.io/local-waves/`.

### Nom de domaine perso (optionnel)
1. Settings → Pages → Custom domain : `tondomaine.fr`.
2. Dans `astro.config.mjs` : `site: 'https://tondomaine.fr'` et supprime la ligne `base`.

## Pour les développeurs

```bash
npm install
npm run dev      # http://localhost:4321/local-waves/
npm run build
```

- Articles : `src/content/articles/{fr,en}/*.md`
- Couleurs et polices : `src/styles.css`
- Traductions de l'interface : `src/i18n.ts`
- Logos : `public/logo.svg`, `logo-white.svg`, `logo-stacked.svg`, `icon.svg`
