import { defineConfig } from "oxlint";

export default defineConfig({
  env: { browser: true, es2026: true, node: true },
  ignorePatterns: ["**/dist/**", "**/.next/**"],
  rules: { "jsx-a11y/prefer-tag-over-role": "off" },
  plugins: ["oxc", "typescript", "unicorn", "import", "react", "jsx-a11y"],
});
