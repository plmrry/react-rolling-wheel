import childProcess from "node:child_process";
import fs from "node:fs";
import module from "node:module";
import path from "node:path";
import url from "node:url";

const wheels = ["button-wheel", "scrolling-wheel"];
const entry = (wheel) => `@react-rolling-wheel/package/${wheel}`;
const sources = new Map(
  wheels.map((wheel) => [import.meta.resolve(entry(wheel)), wheel]),
);
const stylesheet = import.meta
  .resolve("@react-rolling-wheel/package/styles.css");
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
  ...Array.from(sources.keys(), (source) => url.fileURLToPath(source)),
]);

const hooks = module.registerHooks({
  load(specifier, context, nextLoad) {
    if (specifier === stylesheet) {
      return { format: "module", shortCircuit: true, source: "" };
    }
    if (sources.has(specifier)) {
      return {
        format: "module",
        shortCircuit: true,
        source: fs.readFileSync(
          path.join(output.path, `${sources.get(specifier)}.js`),
          "utf8",
        ),
      };
    }
    return nextLoad(specifier, context);
  },
});

const { ButtonWheel } = await import(entry("button-wheel"));
const { ScrollingWheel } = await import(entry("scrolling-wheel"));
hooks.deregister();

export { ButtonWheel, ScrollingWheel };
