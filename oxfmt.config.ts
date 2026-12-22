import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: ["**/dist/**", "**/.next/**", "pnpm-lock.yaml"],
  printWidth: 80,
  tabWidth: 2,
  trailingComma: "all",
});
