import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Content folders hold prose, not source. Editor config that lives beside
    // them (Obsidian plugin bundles especially) will OOM the linter.
    "articles/**",
    "articles_archive/**",
    "**/.obsidian/**",
    "**/.copilot/**",
    "design_system/**",
  ]),
]);

export default eslintConfig;
