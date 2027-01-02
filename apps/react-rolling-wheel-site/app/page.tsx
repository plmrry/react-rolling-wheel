import { Example } from "./example";

export default function Page() {
  return (
    <main className="py-12">
      <h2 className="font-serif text-5xl tracking-tight sm:text-7xl">
        ScrollingWheel
      </h2>
      <p className="mbs-4 mbe-10 text-foreground-muted">
        Scroll up or down on any wheel. Each list loops in both directions.
      </p>
      <Examples wheel="scrolling" />
      <h2 className="mbs-20 font-serif text-5xl tracking-tight sm:text-7xl">
        ButtonWheel
      </h2>
      <p className="mbs-4 mbe-10 text-foreground-muted">
        Press an arrow to roll the wheel by one. Nothing scrolls.
      </p>
      <Examples wheel="button" />
    </main>
  );
}
export type Page = typeof Page;

function Examples(props: { wheel: "button" | "scrolling" }) {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <Example title="Digits" wheel={props.wheel}>
        {Array.from({ length: 10 }, (_, digit) => (
          <span className="font-mono" key={digit}>
            {digit}
          </span>
        ))}
      </Example>
      <Example title="Weekdays" wheel={props.wheel}>
        {[
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </Example>
      <Example title="Colors" wheel={props.wheel}>
        {["Amber", "Coral", "Lilac", "Sky", "Mint"].map((color, index) => (
          <span className="flex w-28 items-center gap-3" key={color}>
            <span
              className="size-5 rounded-full"
              style={{
                backgroundColor: [
                  "#ffca45",
                  "#ff816a",
                  "#c0a7ff",
                  "#79ccff",
                  "#7be5bd",
                ][index],
              }}
            />
            {color}
          </span>
        ))}
      </Example>
    </div>
  );
}
