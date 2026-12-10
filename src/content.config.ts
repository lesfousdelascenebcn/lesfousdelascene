import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const editions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/editions' }),
  schema: z.object({
    annee: z.number(),
    titre: z.string(),
    en_cours: z.boolean().default(false),
    affiches: z.array(z.string()).nullish().transform((v) => v ?? []),
    dates: z
      .array(
        z.object({
          libelle: z.string().nullish(),
          date: z.coerce.date().nullish(),
          lieu: z.string().nullish(),
          reservation: z.string().nullish(),
          programme_pdf: z.string().nullish(),
        }),
      )
      .nullish()
      .transform((v) => v ?? []),
    photos: z
      .array(z.object({ image: z.string(), legende: z.string().nullish() }))
      .nullish()
      .transform((v) => v ?? []),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({ titre: z.string(), intro: z.string().nullish() }),
});

const agenda = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/agenda' }),
  schema: z.object({
    titre: z.string(),
    auteur: z.string().nullish(),
    troupe: z.string().nullish(),
    lieu: z.string().nullish(),
    adresse: z.string().nullish(),
    lien: z.string().nullish(),
    billetterie: z.string().nullish(),
    image: z.string().nullish(),
    // « quand » est enregistré par Pages CMS sous la forme 2026-05-12T20:00 (heure de Barcelone)
    dates: z
      .array(z.object({ quand: z.union([z.string(), z.date()]).transform((v) => (v instanceof Date ? v.toISOString().slice(0, 16) : String(v))) }))
      .nullish()
      .transform((v) => v ?? []),
  }),
});

export const collections = { editions, pages, agenda };
