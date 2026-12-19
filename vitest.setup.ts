import { execSync } from "node:child_process";
import { copyFileSync } from "node:fs";

/**
 * `astro sync` writes the content store to the build cache, but under
 * Vitest (a dev-mode Vite server) astro:content reads it from `.astro/`.
 */
export default function setup() {
  execSync("npx astro sync", { stdio: "ignore" });
  copyFileSync("node_modules/.astro/data-store.json", ".astro/data-store.json");
}
