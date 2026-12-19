/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

export default getViteConfig({ test: { globalSetup: ["vitest.setup.ts"] } });
