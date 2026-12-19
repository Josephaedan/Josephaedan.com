import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** A collection loaded from `src/content/<name>`, one entry per file, id = file name. */
function fileCollection<Schema extends z.ZodType>(
  name: string,
  extension: "md" | "json",
  schema: Schema
) {
  return defineCollection({
    loader: glob({
      pattern: `*.${extension}`,
      base: `./src/content/${name}`,
      generateId: ({ entry }) => entry.replace(/\.[^.]+$/, ""),
    }),
    schema,
  });
}

export const collections = {
  technologies: fileCollection(
    "technologies",
    "json",
    z.object({ Title: z.string(), Subtitle: z.string(), URL: z.url() })
  ),
  education: fileCollection(
    "education",
    "md",
    z.object({
      Title: z.string(),
      Subtitle: z.string(),
      Date: z.string(),
      Published: z.date(),
    })
  ),
  experience: fileCollection(
    "experience",
    "md",
    z.object({
      Title: z.string(),
      Company: z.string(),
      Date: z.string(),
      Published: z.date(),
      Technologies: z.array(reference("technologies")),
    })
  ),
  achievements: fileCollection(
    "achievements",
    "md",
    z.object({ Title: z.string(), Date: z.string(), Published: z.date() })
  ),
  projects: fileCollection(
    "projects",
    "md",
    z.object({
      Title: z.string(),
      URL: z.url().optional(),
      Date: z.string(),
      Published: z.date(),
      Technologies: z.array(reference("technologies")),
    })
  ),
};
