import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: ["**/.next/**", "/.archive/**", "pnpm-lock.yaml"],
  options: {
    typeAware: true,
    typeCheck: true,
  },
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
  plugins: ["oxc", "typescript", "unicorn", "import"],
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
  sortTailwindcss: {
    stylesheet: "./apps/react-rolling-wheel-site/app/globals.css",
  },
  tabWidth: 2,
  trailingComma: "none",
});
