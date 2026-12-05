# BoosTV

> Ton média boosté pour découvrir la musique et les cultures au-delà des frontières.
>
> *Get informed or keep trying.*

Média urbain bilingue (FR/EN) : Musique, Culture, Lifestyle. Site construit avec [Astro](https://astro.build) et hébergé gratuitement sur GitHub Pages.

## Écrire un article (sans coder)

1. Va sur **https://app.pagescms.org** et connecte-toi avec GitHub.
2. Ouvre le dépôt `BoosTV`.
3. Choisis **🇫🇷 Articles (Français)** ou **🇬🇧 Articles (English)**, puis **Ajouter**.
4. Remplis le titre, le chapô, la catégorie, l'image, puis le texte, et enregistre.
5. Le site se met à jour tout seul en 1 à 2 minutes.

**Relier un article FR à sa version EN** : mets la même *clé de traduction* (ex. `album-xyz`) dans les deux versions. Le bouton FR/EN de l'article mènera alors directement à la traduction.

**Réseaux sociaux** : menu « ⚙️ Réglages du site », colle tes liens. Ils apparaissent dans le pied de page.

**Vidéo YouTube dans un article** : colle le code d'intégration `<iframe …>` fourni par YouTube (bouton Partager → Intégrer).

## Mise en ligne (une seule fois)

Sur GitHub : **Settings → Pages → Source : GitHub Actions**.
Le site sera visible sur `https://boostv.fr`.

### Nom de domaine
Le site est relié à **boostv.fr** (acheté chez OVH) :
- Zone DNS OVH : 4 enregistrements A vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` et un CNAME `www` vers `neymar92.github.io.`
- GitHub : Settings → Pages → Custom domain = `boostv.fr`, « Enforce HTTPS » coché.
- Ne pas oublier de renouveler le domaine chaque année chez OVH.

## Pour les développeurs

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build
```

- Articles : `src/content/articles/{fr,en}/*.md`
- Couleurs et polices : `src/styles.css`
- Traductions de l'interface : `src/i18n.ts`
- Logos : `public/logo.svg`, `logo-white.svg`, `logo-stacked.svg`, `icon.svg`
