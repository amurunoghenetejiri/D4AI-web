import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/** D4AI on Vercel — pin Node 20 (24 breaks many Vercel regions). */
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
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
