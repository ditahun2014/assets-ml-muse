import { defineConfig } from "astro/config";

// Domain placeholder: ganti di src/data/site.ts setelah deploy pertama,
// lalu samakan nilai site di sini dengan domain publik aslinya.
export default defineConfig({
  site: "https://example.com",
  build: { inlineStylesheets: "always" },
});
