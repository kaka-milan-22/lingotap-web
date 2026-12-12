import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.iso.date(),
    category: z.enum(["reading", "translation", "vocabulary"]),
    related: z.array(z.string()).min(2),
    reviewer: z.literal("Kaka").optional(),
    author: z.literal("Kaka").optional(),
  }),
});
export const collections = { guides };
