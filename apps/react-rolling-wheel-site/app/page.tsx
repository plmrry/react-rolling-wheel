import { CodeSamples } from "./code-samples";
import { CopyButton } from "./copy-button";
import { ExplodedView } from "./exploded-view";
import { Odometer } from "./odometer";
import { Test } from "./test";

export default function Page() {
  return (
    <main className="@container-size">
      <Test />
      {/* <Odometer />
      <InstallCommand />
      <section>
        <h2 className="font-serif text-[clamp(1rem,3vw,3rem)]">
          Exploded view
        </h2>
        <ExplodedView />
      </section>
      <section id="code">
        <h2 className="font-serif text-[clamp(1.8rem,4vw,2.25rem)] leading-[1.12] font-normal tracking-[-0.035em]">
          Code samples
        </h2>
        <CodeSamples />
      </section> */}
    </main>
  );
}
export type Page = typeof Page;

function InstallCommand() {
  const install = "pnpm install react-rolling-wheel";
  return (
    <div className="mx-auto flex w-fit items-center justify-between gap-8 rounded-lg bg-card px-4 py-2 text-sm whitespace-nowrap outline outline-line">
      <code>{install}</code>
      <CopyButton text={install} />
    </div>
  );
}
