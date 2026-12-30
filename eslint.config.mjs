import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  // Rule: only the modules may use the database (ADR-0005)
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/modules/**", "src/lib/db.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/lib/db", "**/generated/prisma/**", "@prisma/*"],
              message: "Only src/modules may use the database. Call a module.",
            },
          ],
        },
      ],
    },
  },
  // Rule: colours live in globals.css, not in the screens
  {
    files: ["src/**/*.tsx"],
    // The Next.js starter page. Remove this line when we write our own home page.
    ignores: ["src/app/page.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "Literal[value=/(^|\\[)#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\\b/i]",
          message: "Use a colour name from globals.css, not a hex code.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    "src/generated/**",
  ]),
]);

export default eslintConfig;
