import { Code } from "#/components/code";
import { CopyButton } from "#/components/copy-button";
import { Odometer, Trees } from "#/components/demos";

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

// A wheel per digit
<RollingNumber value={miles} digits={6} />`;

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
          <a href="#use">Use it</a>
          <a href={REPO}>GitHub</a>
        </nav>
        <div className="dash">
          <Odometer />
        </div>
        <div className="intro">
          <h1>A 3D wheel in plain CSS</h1>
          <div>
            <p>
              Every digit is a face on a real cylinder. CSS works out the
              geometry, the rolling and the carrying. React only writes the
              number down.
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
          </div>
          <Code lang="css">{wheelRule}</Code>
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
              A number reads as plain text to screen readers. Label a wheel
              yourself when it stops on one face. With reduced motion, faces
              change without rolling.
            </p>
          </div>
          <div className="codes">
            <Code lang="css">{styling}</Code>
            <Code lang="tsx">{attributes}</Code>
          </div>
        </section>
      </main>

      <footer className="band">
        <p>MIT licensed.</p>
        <a href={REPO}>Source on GitHub</a>
      </footer>
    </>
  );
}
