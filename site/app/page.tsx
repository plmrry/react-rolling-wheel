import { Code } from "#/components/code";
import { CopyButton } from "#/components/copy-button";
import { Mechanics, Odometer, Trees } from "#/components/demos";
import "./home.css";

const REPO = "https://github.com/plmrry/react-rolling-wheel";
const INSTALL = "npm install react-rolling-wheel";

const wheelRule = `rolling-wheel > * {
  --step: calc(360deg / sibling-count());

  grid-area: 1 / 1;
  height: 1lh;
  backface-visibility: hidden;
  rotate: x calc(
    (var(--rolling-wheel-index) - sibling-index() + 1) * var(--step)
  );
  transform-origin: 50% 50% calc(-0.5lh / tan(var(--step) / 2));
  transition: rotate 1s;
}`;

const numberRule = `rolling-number > rolling-wheel {
  --rolling-wheel-index: round(
    down,
    var(--rolling-number-value) /
      pow(10, sibling-count() - sibling-index())
  );
}`;

const scrollRule = `rolling-scroller {
  timeline-scope: --rolling-wheel-scroll;
}

/* The scroller, with a row per face */
rolling-scroller > [role="group"] {
  overflow-y: scroll;
  scroll-snap-type: y proximity;
  scroll-timeline: --rolling-wheel-scroll;
}

/* The wheel underneath */
rolling-scroller > rolling-wheel {
  animation: rolling-wheel-scroll linear both;
  animation-timeline: --rolling-wheel-scroll;
}`;

const words = `import { RollingNumber, RollingWheel } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

// Rolls through its children
<RollingWheel>
  <span>Oak</span>
  <span>Maple</span>
  <span>Birch</span>
</RollingWheel>

// Rolls to one of them
<RollingWheel index={2}>…</RollingWheel>

// Turns as you scroll it
<RollingWheel scrollable aria-label="Tree">…</RollingWheel>

// A wheel per digit
<RollingNumber value={miles} digits={6} />

// …and each digit scrolls
<RollingNumber
  scrollable
  aria-label="Miles"
  digits={6}
  value={miles}
  onValueChange={setMiles}
/>`;

const styling = `.my-wheel {
  line-height: 1.2;                   /* height of a face */
  --rolling-wheel-view: 3;            /* faces showing */
  --rolling-wheel-perspective: 6em;   /* smaller is rounder */
  --rolling-wheel-duration: 500ms;
  --rolling-wheel-easing: ease-out;
  --rolling-wheel-delay: -4s;         /* start two faces in */
  --rolling-wheel-mask: none;         /* drop the fade */
}`;

const attributes = `<RollingWheel data-paused />
<RollingWheel data-exposed />
<RollingWheel index={1} aria-label="Maple" />`;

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
          <a href="/scroll">Scroll demo</a>
          <a href="#use">Use it</a>
          <a href={REPO}>GitHub</a>
        </nav>
        <p className="animation-warning">
          <strong>Limited animation support.</strong> Your browser doesn’t
          support <code>animation-composition: add</code>, so wheels that roll
          automatically may jump between faces.
        </p>
        <div className="dash">
          <Odometer />
        </div>
        <div className="intro">
          <h1>
            A 3D wheel. <em>Almost</em> all CSS
            <a aria-label="How much is CSS?" href="#css-note">
              <sup>*</sup>
            </a>
          </h1>
          <div>
            <p>
              Every digit is a face on a real cylinder. CSS works out the
              geometry, the rolling and the carrying. React supplies the value
              and the accessible text.
            </p>
            <div className="install">
              <code>{INSTALL}</code>
              <CopyButton text={INSTALL} />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="band dark">
          <div>
            <h2>The wheel</h2>
            <p>
              Each face knows its place from <code>sibling-index()</code> and
              turns around an axis behind it. Add or remove children and the
              wheel resizes itself.
            </p>
            <Trees />
            <p id="prior-art">
              <strong>Prior art</strong> ·{" "}
              <a href="https://github.com/ncdai/react-wheel-picker/">
                React Wheel Picker
              </a>{" "}
              by ncdai
            </p>
          </div>
          <Code lang="css">{wheelRule}</Code>
        </section>

        <section className="band" id="scroll">
          <div>
            <h2>The scroller</h2>
            <p>
              A <code>scrollable</code> wheel never handles a drag or a swipe.
              An invisible scroller lies on top, and a scroll timeline turns the
              wheel to match. Scroll the yellow sheet to turn the wheel, then
              put the two together to see the real thing.
            </p>
            <p>
              The scroller has no end. Near its last row, it skips back by whole
              turns, and the wheel looks the same.
            </p>
            <Code lang="css">{scrollRule}</Code>
          </div>
          <Mechanics />
        </section>

        <section className="band">
          <div>
            <h2>The number</h2>
            <p>
              Every wheel counts the whole number in its own place, so 199 rolls
              on to 200 like an odometer.
            </p>
          </div>
          <Code lang="css">{numberRule}</Code>
        </section>

        <section className="band use" id="use">
          <div>
            <h2>Use it</h2>
            <p>
              Both components are stateless and render on the server. They need
              React 19 and a browser with <code>sibling-index()</code>: Chrome
              138, Safari 26.2 or Firefox 154.
            </p>
          </div>
          <Code lang="tsx">{words}</Code>
        </section>

        <section className="band">
          <div>
            <h2>Style it</h2>
            <p>
              Everything about the look is a CSS variable, set on a wheel or
              anything around it. Pausing and tilting are data attributes.
            </p>
            <p>
              By default, a number is labelled with its value. Give a wheel a
              label when it stops on one face. With reduced motion, faces change
              without rolling.
            </p>
          </div>
          <div className="codes">
            <Code lang="css">{styling}</Code>
            <Code lang="tsx">{attributes}</Code>
          </div>
        </section>
        <section className="band">
          <div>
            <h2>For screen readers</h2>
            <p>
              Choose an <code>ariaMode</code> on either component. Use{" "}
              <code>time</code> for a clock and <code>timer</code> for elapsed
              or remaining time. Use <code>status</code> to announce changes
              politely.
            </p>
            <p>
              Use <code>meter</code> for a measurement, <code>progressbar</code>{" "}
              for task completion, <code>image</code> for a single label or{" "}
              <code>decorative</code> to hide redundant visuals.
            </p>
          </div>
          <Code lang="tsx">{`<RollingWheel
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
/>`}</Code>
        </section>
      </main>

      <footer className="band">
        <p id="css-note" tabIndex={-1}>
          * React Rolling Wheel uses zero React hooks and runs almost entirely
          on CSS. CSS shapes the cylinder, rolls the faces and carries the
          digits. React creates the faces for each digit and renders the
          accessible markup. A scrollable wheel uses a little JavaScript to loop
          and carry. The demo buttons use JavaScript to change the value and
          tilt the wheels.
        </p>
        <p>MIT licensed.</p>
        <a href={REPO}>Source on GitHub</a>
      </footer>
    </>
  );
}
export type Page = typeof Page;
