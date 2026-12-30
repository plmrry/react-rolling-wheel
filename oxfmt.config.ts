import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: [
    "**/dist/**",
    "**/.next/**",
    "pnpm-lock.yaml",
    // yaml-sort formats this one, with other quotes.
    "pnpm-workspace.yaml",
    "/.archive/**",
  ],
  overrides: [
    {
      excludes: ["**/*.json", "**/*.jsonc"],
      files: [
        "**/*.cjs",
        "**/*.cts",
        "**/*.js",
        "**/*.jsx",
        "**/*.mjs",
        "**/*.mts",
        "**/*.ts",
        "**/*.tsx",
      ],
      options: { trailingComma: "all" },
    },
  ],
  printWidth: 80,
  sortImports: {
    customGroups: [
      {
        elementNamePattern: ["react", "react-**"],
        groupName: "react-libs",
      },
    ],
    groups: [
      "react-libs",
      "type-import",
      ["value-builtin", "value-external"],
      "type-internal",
      "value-internal",
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
      "unknown",
    ],
    internalPattern: ["#/"],
    newlinesBetween: false,
  },
  sortPackageJson: {
    sortScripts: true,
  },
  tabWidth: 2,
  trailingComma: "none",
});
