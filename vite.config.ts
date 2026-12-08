import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/** Pin Node 20 for Vercel serverless; SPA shell so / always has HTML. */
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
