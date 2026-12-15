import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Short line under the title on the home card only (not the preview or project page). */
    cardNote: z.string().optional(),
    previewNote: z.string().optional(),
    year: z.string(),
    order: z.number().int(),
    featured: z.boolean().default(true),
    contributors: z.string().optional(),
    /** Top-of-page video or embed when `src` is set. */
    player: z.enum(['loop', 'embed']).optional(),
    src: z.string().min(1).optional(),
    poster: z.string().optional(),
    portrait: z.string().optional(),
    stills: z.array(z.string().min(1)).optional(),
    /** Full-page background on the project detail page (e.g. #785ca7). */
    pageBackground: z
      .string()
      .regex(/^#[0-9a-fA-F]{6}$/)
      .optional(),
    /** Main text colour when `pageBackground` is set (e.g. #ffffff). */
    pageText: z
      .string()
      .regex(/^#[0-9a-fA-F]{6}$/)
      .optional(),
  }).refine((data) => !data.player || Boolean(data.src?.trim()), {
    message: 'src is required when player is set',
    path: ['src'],
  }),
});

export const collections = { projects };
