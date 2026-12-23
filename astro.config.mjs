import { defineConfig } from "astro/config";

// Custom domain on GitHub Pages: no `base` path is needed.
export default defineConfig({
  site: "https://taturag.me",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
});
