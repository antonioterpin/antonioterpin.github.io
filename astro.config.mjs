import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://antonioterpin.com",
  redirects: {
    "/awards": "/media/material/Antonio_Terpin_CV.pdf",
    "/experience": "/media/material/Antonio_Terpin_CV.pdf",
    "/research/learning-under-constraints": "/research/other/#motion-planning",
    "/research/control-from-first-principles": "/research/other/#pendulum",
  },
  integrations: [
    mdx(),
    sitemap({ filter: (url) => new URL(url).pathname !== "/research/" }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
