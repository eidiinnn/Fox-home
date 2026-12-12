import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Relative paths, so the build works as an extension and on GitHub Pages.
  base: "./",
  server: { port: 3000 },
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "src/setupTests.js",
    css: true,
  },
});
