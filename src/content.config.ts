import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['musique', 'culture', 'lifestyle']),
    cover: z.string().optional(),
    // Crédit / licence de la photo, ex : Photo : Nom / Wikimedia Commons – [CC BY-SA 4.0](https://...)
    coverCredit: z.string().optional(),
    author: z.string().default('BoosTV'),
    translationKey: z.string().optional(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
