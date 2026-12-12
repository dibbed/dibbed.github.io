import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  // Root-hosted GitHub Pages portfolio; absolute assets work on case-study deep links.
  base: "/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  // Preserve dynamic-import boundaries instead of forced eager shared chunks.
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
