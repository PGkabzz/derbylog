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
    coverage: {
      // Our own code: the modules and the shared parts
      include: [
        "src/modules/**/*.{ts,tsx}",
        "src/components/shared/**/*.{ts,tsx}",
      ],
      // Made-up data for the tests is not code to measure
      exclude: ["src/**/sample-*.ts"],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
