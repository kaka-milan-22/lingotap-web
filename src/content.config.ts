import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.iso.date(),
    published: z.iso.date().optional(),
    category: z.enum([
      "reading",
      "translation",
      "vocabulary",
      "developer",
      "pronunciation",
      "tutorials",
    ]),
    related: z.array(z.string()).min(3).max(5),
    reviewer: z.literal("Kaka").optional(),
    author: z.literal("Kaka").optional(),
  }),
});
export const collections = { guides };
