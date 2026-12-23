import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const photos = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/photos" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    image: image(),
    description: z.string(),
    taken: z.coerce.date()
  })
})

export const collections = { photos };