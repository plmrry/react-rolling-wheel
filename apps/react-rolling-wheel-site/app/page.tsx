import { Code } from "./code";
import { CopyButton } from "./copy-button";
import { Mechanics, Odometer, Versions } from "./demos";

const repo = "https://github.com/plmrry/react-rolling-wheel";
const install = "npm install react-rolling-wheel";
const samples = {
  Accessibility: `<RollingWheel
  ariaMode="time"
  dateTime="09:00"
  aria-label="9 AM"
  index={1}
>
  <span>8 AM</span>
  <span>9 AM</span>
  <span>10 AM</span>
</RollingWheel>

<RollingNumber
  ariaMode="meter"
  aria-label="Battery level"
  aria-valuemax={100}
  value={78}
/>`,
  Buttons: `"use client";

import { useState } from "react";
import { RollingNumber } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

export function Stepper() {
  const [miles, setMiles] = useState(1987);
  return (
    <RollingNumber
      buttons
      aria-label="Miles"
      digits={4}
      value={miles}
      onValueChange={setMiles}
    />
  );
}`,
  "Cylinder geometry": `rolling-wheel > * {
  --step: calc(360deg / sibling-count());
  grid-area: 1 / 1;
  height: 1lh;
  backface-visibility: hidden;
  transform: rotateX(calc(
    (var(--rolling-wheel-index) - sibling-index() + 1) * var(--step)
  ));
  transform-origin: 50% 50% calc(-0.5lh / tan(var(--step) / 2));
}

rolling-number > rolling-wheel {
  --rolling-wheel-index: round(
    down, var(--rolling-number-value) /
      pow(10, sibling-count() - sibling-index())
  );
}`,
  "Rolling number": `import { RollingNumber } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

export function Counter({ value }: { value: number }) {
  return <RollingNumber value={value} digits={6} />;
}`,
  "Rolling wheel": `import { RollingWheel } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

export function Trees() {
  return (
    <RollingWheel aria-label="Trees">
      <span>Oak</span>
      <span>Maple</span>
      <span>Birch</span>
    </RollingWheel>
  );
}`,
  Scrolling: `"use client";

import { useState } from "react";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

export function Picker() {
  const [miles, setMiles] = useState(123987);
  return (
    <>
      <RollingNumber
        scrollable
        aria-label="Miles"
        digits={6}
        value={miles}
        onValueChange={setMiles}
      />
      <RollingWheel scrollable aria-label="Tree">
        <span>Oak</span>
        <span>Maple</span>
        <span>Birch</span>
      </RollingWheel>
    </>
  );
}`,
  Styling: `rolling-wheel {
  line-height: 1.2;
  --rolling-wheel-view: 3;
  --rolling-wheel-perspective: 6em;
  --rolling-wheel-duration: 500ms;
  --rolling-wheel-easing: ease-out;
  --rolling-wheel-delay: -4s;
  --rolling-wheel-mask: none;
}`,
};
export default function Page() {
  return (
    <div className="m-auto w-[min(100%-2.5rem,56rem)] text-foreground">
      <header className="flex min-h-[clamp(76px,9vw,96px)] items-center justify-between border-be border-line">
        <h1 className="flex items-center gap-[0.55rem] font-serif text-[clamp(18px,4.9vw,24px)] leading-[1.12] font-normal tracking-[-0.035em] before:h-[1.05em] before:w-[1.4em] before:-skew-x-9 before:rounded-[0.19em] before:bg-[linear-gradient(to_right,currentColor_28%,transparent_28%_36%,currentColor_36%_64%,transparent_64%_72%,currentColor_72%)] before:text-primary max-[366px]:before:hidden">
          React Rolling Wheel
        </h1>
        <nav className="flex items-center gap-[clamp(0.6rem,3.6vw,2rem)]">
          <a
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-[0.15rem] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-foreground-muted hover:text-primary"
            href="#code"
          >
            Code
          </a>
          <a
            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-[0.15rem] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-foreground-muted after:size-4 after:flex-none after:bg-current after:[mask:url(lucide-static/icons/arrow-up-right.svg)_center/contain_no-repeat] hover:text-primary"
            href={repo}
          >
            GitHub
          </a>
        </nav>
      </header>
      <main>
        <Odometer />
        <div className="relative my-6 flex items-center justify-between rounded-[10px] bg-card py-1.5 ps-4 pe-2 text-sm wrap-anywhere outline outline-line max-[366px]:text-[0.8rem]">
          <code>{install}</code>
          <CopyButton text={install} />
        </div>
        <Versions />
        <Mechanics />
        <section
          className="border-be border-line py-[clamp(36px,6vw,64px)]"
          id="code"
        >
          <h2 className="font-serif text-[clamp(1.8rem,4vw,2.25rem)] leading-[1.12] font-normal tracking-[-0.035em]">
            Code samples
          </h2>
          {Object.entries(samples).map(([name, text]) => (
            <details
              className="group border-bs border-line"
              key={name}
              open={name === "Rolling number"}
            >
              <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between text-[1.15rem] font-semibold after:size-4.5 after:flex-none after:bg-current after:[mask:url(lucide-static/icons/chevron-down.svg)_center/contain_no-repeat] group-open:after:rotate-180 hover:text-primary [&::-webkit-details-marker]:hidden">
                {name}
              </summary>
              <div className="relative mbe-6 rounded-[10px] bg-card py-4.5 ps-4 pe-3 text-sm wrap-anywhere outline outline-line [&_pre]:overflow-auto [&_pre]:bg-transparent! [&_pre]:pe-10 [&_pre]:leading-[1.65] [&_pre_code]:block [&_pre_code]:min-w-max [&_pre_code]:pe-10.5 [&>button]:absolute [&>button]:inset-e-1.5 [&>button]:inset-bs-1 [&>button]:bg-card">
                <CopyButton label={`Copy ${name} sample`} text={text} />
                <Code
                  lang={
                    name === "Styling" || name === "Cylinder geometry"
                      ? "css"
                      : "tsx"
                  }
                >
                  {text}
                </Code>
              </div>
            </details>
          ))}
        </section>
      </main>
      <footer className="flex items-center justify-between py-6 text-foreground-muted">
        MIT License
        <a
          className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-[0.15rem] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-foreground-muted after:size-4 after:flex-none after:bg-current after:[mask:url(lucide-static/icons/arrow-up-right.svg)_center/contain_no-repeat] hover:text-primary"
          href={`${repo}#readme`}
        >
          Documentation
        </a>
      </footer>
    </div>
  );
}
export type Page = typeof Page;
