import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ es: z.string(), en: z.string() });

/**
 * Proyectos: un archivo por idioma en src/content/projects/{es,en}/.
 * El estado (status y stage) alimenta la tarjeta, la línea de progreso,
 * el adelanto de la vena ("2 en curso · 2 por venir") y la sección "Lo que viene".
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      code: z.string(), // "E-01"
      path: z.string(), // ruta pública, igual en ES y EN (no se llama slug: glob lo usaría como id)
      title: z.string(),
      question: z.string(),
      summary: z.string(),
      meta: z.string(), // línea de metadatos completa, va DEBAJO del título
      tag: z.string(), // versión corta para tarjetas: "REDES + ML"
      color: z.enum(['cyan', 'amber', 'lilac', 'pink']),
      status: z.enum(['curso', 'semilla', 'terminado']),
      featured: z.boolean().default(false),
      order: z.number(),
      stage: z.number().min(0).max(5), // etapas completadas (la siguiente es la actual)
      stages: z.array(z.string()).length(5),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      figureCaption: z.string().optional(),
      repo: z.url().optional(),
      notebook: z.url().optional(),
      why: z.string().optional(),
      data: z.string().optional(),
      method: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
      findings: z.string().optional(),
      learned: z.string().optional(),
    }),
});

/** Habilidades: state = arraigado (las uso) | creciendo (las estudio) | siguiente. */
const skills = defineCollection({
  loader: file('./src/content/skills.json'),
  schema: z.object({
    name: localized,
    state: z.enum(['arraigado', 'creciendo', 'siguiente']),
    order: z.number(),
    proof: z.url().optional(), // repo o notebook que la demuestra
  }),
});

/** Formación. Sin años ni semestre, por decisión de Andrés. */
const education = defineCollection({
  loader: file('./src/content/education.json'),
  schema: z.object({
    title: localized,
    detail: localized,
    inProgress: z.boolean().default(false),
    order: z.number(),
  }),
});

/** Cursos y certificados. Solo los completados llevan enlace de verificación. */
const certifications = defineCollection({
  loader: file('./src/content/certifications.json'),
  schema: z.object({
    title: localized,
    issuer: z.string(),
    status: z.enum(['en-curso', 'completado']),
    verifyUrl: z.url().optional(),
    order: z.number(),
  }),
});

export const collections = { projects, skills, education, certifications };
