import type { ReactNode } from "react";
import { Code } from "#/components/code";
import { CopyButton } from "#/components/copy-button";
import {
  Anatomy,
  Clock,
  Locales,
  Price,
  Spin,
  Trees,
} from "#/components/examples";
import { Odometer } from "#/components/odometer";

const REPO = "https://github.com/plmrry/react-rolling-wheel";
const INSTALL = "npm install react-rolling-wheel";

const usage = `import { RollingNumber } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

export function Total({ value }) {
  return (
    <RollingNumber
      value={value}
      format={{ style: "currency", currency: "USD" }}
    />
  );
}`;

const numberProps = [
  [
    "value",
    "number | bigint",
    "The number to show. Change it and the wheels roll.",
  ],
  [
    "format",
    "Intl.NumberFormatOptions",
    "Currency, decimals, compact notation and so on.",
  ],
  ["locale", "string", "Sets digits and separators. Defaults to en-US."],
  [
    "trend",
    "auto | up | down | shortest",
    "Which way to roll. Auto follows the number.",
  ],
  [
    "wheelSizes",
    "{ [place]: digits }",
    "Shorter wheels. { 1: 6 } makes the tens 0 to 5.",
  ],
  ["turns", "number", "Extra full turns before landing."],
  ["stagger", "ms", "Delay from one wheel to the next. Defaults to 40."],
  ["rollIn", "boolean", "Roll up from zero on first appearance."],
] as const;

const wheelProps = [
  ["children", "elements", "One face each."],
  ["index", "number", "The face at the front. It wraps."],
  ["direction", "shortest | forward | backward", "Which way to turn."],
  ["autoPlay", "boolean", "Keep turning, driven by CSS alone."],
  ["interval", "ms", "Time per face with autoPlay. Defaults to 2000."],
  ["paused", "boolean", "Hold an autoPlay wheel still."],
] as const;

const sharedProps = [
  ["duration", "ms", "Length of a roll. Defaults to 900."],
  ["easing", "CSS easing", "The default overshoots a little, then settles."],
  ["exposed", "boolean", "Tilt the wheels to show the whole cylinder."],
] as const;

const variables = [
  ["--rolling-wheel-view", "1.7", "How many faces the window shows."],
  [
    "--rolling-wheel-face-height",
    "1.15em",
    "Height of a face, and so the size of the wheel.",
  ],
  ["--rolling-wheel-face", "none", "Background of each face."],
  ["--rolling-wheel-face-padding", "0em", "Space either side of a digit."],
  [
    "--rolling-wheel-perspective",
    "9em",
    "Viewing distance. Smaller looks rounder.",
  ],
  [
    "--rolling-wheel-mask",
    "gradient",
    "Fade at the top and bottom. Use none for a hard edge.",
  ],
  [
    "--rolling-wheel-bleed",
    "1 or 0",
    "Whether the window overlaps the lines around it.",
  ],
] as const;

function Example(props: { children: ReactNode; code: string; title: string }) {
  return (
    <article>
      <h3>{props.title}</h3>
      <div className="stage">{props.children}</div>
      <Code>{props.code}</Code>
    </article>
  );
}

function Reference(props: {
  rows: readonly (readonly [string, string, string])[];
  title: string;
}) {
  return (
    <section className="reference">
      <h3>{props.title}</h3>
      <dl>
        {props.rows.map(([name, type, description]) => (
          <div key={name}>
            <dt>
              <code>{name}</code> <span>{type}</span>
            </dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <header className="band hero">
        <nav>
          <div className="brand">
            <strong>react-rolling-wheel</strong>
            <button aria-describedby="fun-fact" type="button">
              fun fact!
            </button>
            <p id="fun-fact" role="tooltip">
              This page was 100% vibe-slop-coded. But I made the original wheel,
              at least. Thanks for visiting.
            </p>
          </div>
          <a href="#use">Use it</a>
          <a href="#reference">Reference</a>
          <a href={REPO}>GitHub</a>
        </nav>
        <Odometer />
        <div className="intro">
          <h1>Numbers that roll on real wheels</h1>
          <div>
            <p>
              A React component that puts every digit on a 3D cylinder and turns
              it into place. It is plain CSS underneath, with no dependencies.
            </p>
            <div className="install">
              <code>{INSTALL}</code>
              <CopyButton text={INSTALL} />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="band inside">
          <Anatomy />
          <div>
            <h2>Ten faces around one axis</h2>
            <p>
              Each digit is a flat face, pushed out from the centre until its
              edges meet its neighbours. The wheel then turns as a single piece,
              so the browser never has to animate ten separate digits.
            </p>
            <p>
              The rotation never resets. Nine rolls on to zero, and a number
              that shrinks rolls back the way it came.
            </p>
          </div>
        </section>

        <section className="band examples">
          <h2>What you can put on it</h2>
          <div className="grid">
            <Example
              code={`<RollingNumber\n  value={total}\n  format={{ style: "currency", currency: "USD" }}\n/>`}
              title="Prices"
            >
              <Price />
            </Example>
            <Example
              code={`<RollingNumber\n  value={seconds}\n  trend="up"\n  wheelSizes={{ 1: 6 }}\n  format={{ minimumIntegerDigits: 2 }}\n/>`}
              title="Clocks, with six-digit wheels for the tens"
            >
              <Clock />
            </Example>
            <Example
              code={`<RollingNumber\n  value={result}\n  turns={2}\n  stagger={250}\n  duration={2400}\n/>`}
              title="Extra turns"
            >
              <Spin />
            </Example>
            <Example
              code={`<RollingNumber\n  value={1234567.8}\n  locale="hi-IN-u-nu-deva"\n/>`}
              title="Any locale's digits"
            >
              <Locales />
            </Example>
            <Example
              code={`<RollingWheel autoPlay>\n  {trees.map((tree) => (\n    <span key={tree}>{tree}</span>\n  ))}\n</RollingWheel>`}
              title="Words, or anything else"
            >
              <Trees />
            </Example>
          </div>
        </section>

        <section className="band use" id="use">
          <div>
            <h2>Use it</h2>
            <p>
              Import the component and its stylesheet. It works with React 18
              and later, and in Next.js you can render it straight from a Server
              Component.
            </p>
            <p>
              Screen readers get the number as ordinary text. Visitors who ask
              for reduced motion see it change without the roll.
            </p>
          </div>
          <Code>{usage}</Code>
        </section>

        <div className="band references" id="reference">
          <h2>Reference</h2>
          <Reference rows={numberProps} title="RollingNumber" />
          <Reference rows={wheelProps} title="RollingWheel" />
          <Reference rows={sharedProps} title="Both" />
          <Reference rows={variables} title="CSS variables" />
        </div>
      </main>

      <footer className="band">
        <p>MIT licensed.</p>
        <a href={REPO}>Source on GitHub</a>
      </footer>
    </>
  );
}
