// 1. Import utilities from `astro:content`
import {
  AchievementFrontmatter,
  EducationFrontmatter,
  ExperienceFrontmatter,
  ProjectFrontmatter,
  TechnologyFrontmatter,
} from "@/types/collections";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// 2. Define your collection(s)
const educationCollection = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/education", generateId: ({ entry }) => entry.replace(/\.[^.]+$/, "") }),
  schema: EducationFrontmatter,
});

const technologiesCollection = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/technologies", generateId: ({ entry }) => entry.replace(/\.[^.]+$/, "") }),
  schema: TechnologyFrontmatter,
});

const experienceCollection = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/experience", generateId: ({ entry }) => entry.replace(/\.[^.]+$/, "") }),
  schema: ExperienceFrontmatter,
});

const achievementsCollection = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/achievements", generateId: ({ entry }) => entry.replace(/\.[^.]+$/, "") }),
  schema: AchievementFrontmatter,
});

const projectsCollection = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects", generateId: ({ entry }) => entry.replace(/\.[^.]+$/, "") }),
  schema: ProjectFrontmatter,
});

// 3. Export a single `collections` object to register your collection(s)
//    This key should match your collection directory name in "src/content"
export const collections = {
  education: educationCollection,
  technologies: technologiesCollection,
  experience: experienceCollection,
  achievements: achievementsCollection,
  projects: projectsCollection,
};
