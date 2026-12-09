import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"
import { LANGS } from "@lib/i18n"

// Strip trailing /index so directory-style entries (my-post/index.md) keep
// the same URL-friendly id they had in legacy content collections.
function stripIndex({ entry }: { entry: string }) {
  return entry.replace(/\/index\.(md|mdx)$/, "").replace(/\.(md|mdx)$/, "")
}

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog", generateId: stripIndex }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).optional().default([]),
    lang: z.enum(LANGS).optional().default("en"),
    image: z.string().optional(),
  }),
})

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work", generateId: stripIndex }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects", generateId: stripIndex }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
  }),
})

const education = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/education", generateId: stripIndex }),
  schema: z.object({
    place: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
    // A formal degree, as opposed to a certificate or a course. The homepage
    // shows only the three most recent entries, and the degree is the oldest
    // one, so without this flag it fell off the end and the section listed
    // three certificates and no degree.
    degree: z.boolean().optional().default(false),
  }),
})

const staticPages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/staticPages", generateId: stripIndex }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    // false keeps a top-level page out of the header nav; it stays reachable by link.
    nav: z.boolean().optional(),
    // Id of the English page this one translates, for a translation whose URL
    // is not the English path under de/ (de/impressum translates imprint).
    // Without it, de/foo pairs with foo.
    translationOf: z.string().optional(),
  }),
})

export const collections = { blog, work, projects, education, staticPages }
