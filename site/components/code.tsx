import shiki from "@comark/plugin-shiki/core";
import { Markdown } from "@comark/react";
import css from "@shikijs/langs/css";
import tsx from "@shikijs/langs/tsx";
import githubDark from "@shikijs/themes/github-dark-default";
import { cacheLife } from "next/cache";

const plugins = [
  shiki({
    languages: [css, tsx],
    themes: { dark: githubDark, light: githubDark },
  }),
];

/** Highlighted at build time, so no highlighter reaches the browser. */
export async function Code(props: { children: string; lang: "css" | "tsx" }) {
  "use cache";
  cacheLife("max");
  return (
    <Markdown
      plugins={plugins}
    >{`\`\`\`${props.lang}\n${props.children}\n\`\`\``}</Markdown>
  );
}
