import { defineConfig } from "vitest/config"

// Separate config for unit tests so the main vite.config.ts stays untouched.
export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
})
