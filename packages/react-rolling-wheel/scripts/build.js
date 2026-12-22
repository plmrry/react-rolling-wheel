import { execFileSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));

rmSync("dist", { force: true, recursive: true });
execFileSync("pnpm", ["exec", "tsc", "--project", "tsconfig.build.json"], {
  stdio: "inherit",
});
cpSync("src/styles.css", "dist/styles.css");
