import { defineConfig } from "astro/config";

// Domain publik asli; samakan dengan domain di src/data/site.ts.
export default defineConfig({
  site: "https://assets-ml-muse.pages.dev",
  build: { inlineStylesheets: "always" },
});
