import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  urlSlug: z.string().optional(), // URL-Slug, falls abweichend vom Dateinamen
  kurz: z.string(),
  teaser: z.string(),
  description: z.string(),
  order: z.number(),
});

// Dateiname = gemeinsame ID beider Sprachen (für den Sprachumschalter)
const wissen = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/wissen' }), schema });
const wissenSq = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/wissen-sq' }), schema });

export const collections = { wissen, wissenSq };
