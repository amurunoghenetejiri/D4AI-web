import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/**
 * SPA-first on Vercel so the chat UI loads even if SSR functions fail.
 * API routes (/api/d4ai/*) still run as serverless functions.
 */
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    spa: {
      enabled: true,
    },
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
