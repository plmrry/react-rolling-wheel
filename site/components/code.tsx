import { Markdown } from "@comark/react";
import shiki from "@comark/plugin-shiki/core";
import tsx from "@shikijs/langs/tsx";
import githubDark from "@shikijs/themes/github-dark-default";
import githubLight from "@shikijs/themes/github-light-default";
import { cacheLife } from "next/cache";

const plugins = [
  shiki({
    languages: [tsx],
    themes: { dark: githubDark, light: githubLight },
  }),
];

/** Highlighted at build time, so no highlighter reaches the browser. */
export async function Code({ children }: { children: string }) {
  "use cache";
  cacheLife("max");
  return (
    <Markdown plugins={plugins}>{`\`\`\`tsx\n${children}\n\`\`\``}</Markdown>
  );
}
