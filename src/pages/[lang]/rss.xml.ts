import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../../site';
import { LANGS, articleUrl, getArticles, type Lang } from '../../i18n';

export const getStaticPaths = () => LANGS.map((lang) => ({ params: { lang } }));

export async function GET({ params, site }: APIContext) {
  const lang = params.lang as Lang;
  const items = await getArticles(lang);
  return rss({
    title: SITE.name,
    description: SITE.tagline[lang],
    site: site!,
    items: items.map((a) => ({ title: a.data.title, description: a.data.description, pubDate: a.data.date, link: articleUrl(a) })),
  });
}
