import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/** D4AI on Vercel with SPA prerender + Node 20 functions. */
export default defineConfig({
  tanstackStart: {
    spa: { enabled: true },
  },
  nitro: {
    preset: "vercel",
    vercel: {
      functions: {
        runtime: "nodejs20.x",
        maxDuration: 60,
      },
    },
  },
});
