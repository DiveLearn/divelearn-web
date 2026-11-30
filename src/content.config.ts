import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Cada post es un .md en src/content/blog/. draft: true lo deja fuera del sitio.
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().default(""),
  }),
});

// Laboratorios en AWS real (curso Navegando en AWS, CLF-C02). Un .md por lab: m01-basico.md, m01-intermedio.md...
// beta: true = recién publicado, recibiendo comentarios de quienes lo hacen.
const labs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/labs" }),
  schema: z.object({
    modulo: z.number(),
    nivel: z.enum(["basico", "intermedio", "avanzado"]),
    titulo: z.string(),
    servicios: z.array(z.string()).default([]),
    dominio_examen: z.string(),
    tiempo: z.string(),
    costo: z.string(),
    olvidado_un_mes: z.string(),
    creditos: z.string().default(""),
    verificado: z.string(),
    beta: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, labs };
