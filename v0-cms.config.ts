import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    work: defineCollection({
      label: "Selected work and concepts",
      titleField: "titleEn",
      sortBy: "priority",
      sortOrder: "asc",
      schema: z.object({
        titleAr: fields.text(),
        titleEn: fields.text(),
        descriptionAr: fields.textarea(),
        descriptionEn: fields.textarea(),
        category: z.enum(["website", "store", "digital-product"]),
        image: fields.image(),
        href: fields.url().optional(),
        priority: z.number().int().default(0),
        concept: z.boolean().default(true),
        status: z.enum(["draft", "published"]).default("published"),
      }),
    }),
  },
})
