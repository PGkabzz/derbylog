import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Lets tests use the same "@/..." imports as the app
  resolve: { tsconfigPaths: true },
  test: {
    // A pretend browser, so we can test React components
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    // Remove this line once the first test exists
    passWithNoTests: true,
    coverage: {
      // The rules live in the modules, so that is where coverage counts
      include: ["src/modules/**/*.{ts,tsx}"],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
