import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL(".", import.meta.url));
const base = process.env.GITHUB_ACTIONS ? "/tende-da-sole/" : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 8788,
    host: "127.0.0.1",
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        privacy: resolve(root, "privacy/index.html"),
      },
    },
  },
});
