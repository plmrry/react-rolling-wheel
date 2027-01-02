import childProcess from "node:child_process";
import fs from "node:fs";
import module from "node:module";
import path from "node:path";
import url from "node:url";

const entry = "@react-rolling-wheel/package/scrolling-wheel";
const source = import.meta.resolve(entry);
const stylesheet = new URL("./styles.css", source).href;
const compiler = new URL(
  "./bin/tsc",
  import.meta.resolve("typescript/package.json"),
);

using output = fs.mkdtempDisposableSync(
  path.join(import.meta.dirname, ".wheel-"),
);
childProcess.execFileSync(process.execPath, [
  url.fileURLToPath(compiler),
  "--ignoreConfig",
  "--noCheck",
  "--jsx",
  "react-jsx",
  "--module",
  "esnext",
  "--outDir",
  output.path,
  url.fileURLToPath(source),
]);

const hooks = module.registerHooks({
  load(specifier, context, nextLoad) {
    if (specifier === stylesheet) {
      return { format: "module", shortCircuit: true, source: "" };
    }
    if (specifier === source) {
      return {
        format: "module",
        shortCircuit: true,
        source: fs.readFileSync(
          path.join(output.path, "scrolling-wheel.js"),
          "utf8",
        ),
      };
    }
    return nextLoad(specifier, context);
  },
});

const { ScrollingWheel } = await import(entry);
hooks.deregister();

export { ScrollingWheel };
