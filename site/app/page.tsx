import { Code } from "#/components/code";
import { CopyButton } from "#/components/copy-button";
import { Mechanics, Odometer } from "#/components/demos";
import "./home.css";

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
    <div className="guide">
      <header>
        <h1>React Rolling Wheel</h1>
        <nav>
          <a href="#code">Code</a>
          <a className="external" href={repo}>
            GitHub
          </a>
        </nav>
      </header>
      <main>
        <Odometer />
        <Mechanics />
        <section id="code">
          <h2>Code samples</h2>
          <div className="copy install">
            <code>{install}</code>
            <CopyButton text={install} />
          </div>
          {Object.entries(samples).map(([name, text]) => (
            <details key={name} open={name === "Rolling number"}>
              <summary>{name}</summary>
              <div className="copy snippet">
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
      <footer>
        MIT License
        <a className="external" href={`${repo}#readme`}>
          Documentation
        </a>
      </footer>
    </div>
  );
}
export type Page = typeof Page;
