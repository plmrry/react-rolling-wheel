import { ChevronDown } from "lucide-react";
import { Code } from "./code";
import { CopyButton } from "./copy-button";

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

export function CodeSamples() {
  return (
    <div className="grid transition-discrete rule-line [interpolate-size:allow-keywords]">
      {Object.entries(samples).map(([name, text]) => (
        <details
          className="group details-content:block details-content:overflow-clip details-content:opacity-0 details-content:transition-[block-size,content-visibility,opacity] details-content:transition-discrete details-content:duration-1000 details-content:ease-in-out details-content:block-0 open:details-content:opacity-100 open:details-content:block-fit"
          key={name}
          open={name === "Rolling number"}
        >
          <summary className="flex h-15 cursor-pointer list-none items-center justify-between text-lg font-semibold select-none hover:text-primary">
            <span>{name}</span>
            <ChevronDown className="transition-[rotate] duration-300 group-open:rotate-180" />
          </summary>
          <div className="relative rounded-xl bg-card px-4 py-4 text-sm wrap-anywhere outline outline-line [&_pre]:overflow-auto [&_pre]:bg-transparent! [&_pre]:pe-10 [&_pre_code]:block [&_pre_code]:min-w-max [&>button]:absolute">
            <CopyButton className="absolute inset-e-2 inset-bs-2" text={text} />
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
          <div className="h-4"></div>
        </details>
      ))}
    </div>
  );
}
