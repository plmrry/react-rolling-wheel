import type React from "react";
import { ScrollingWheel } from "react-rolling-wheel/scrolling-wheel";

function Example(props: { children: React.ReactNode; title: string }) {
  return (
    <section>
      <h3 className="mbe-3 font-mono text-xs tracking-widest text-primary uppercase">
        {props.title}
      </h3>
      <div className="relative h-70 rounded-2xl border border-line bg-background-muted text-2xl leading-14 before:pointer-events-none before:absolute before:inset-x-2 before:inset-bs-1/2 before:h-14 before:-translate-y-1/2 before:rounded-lg before:bg-primary/12 before:ring-1 before:ring-primary/40 [&_rolling-wheel-row]:h-14 [&_rolling-wheel-scroller]:mask-y-from-35%">
        <ScrollingWheel aria-label={props.title}>
          {props.children}
        </ScrollingWheel>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="py-12">
      <h2 className="font-serif text-5xl tracking-tight sm:text-7xl">
        ScrollingWheel
      </h2>
      <p className="mbs-4 mbe-10 text-foreground-muted">
        Scroll up or down on any wheel. Each list loops in both directions.
      </p>
      <div className="grid gap-6 sm:grid-cols-3">
        <Example title="Digits">
          {Array.from({ length: 10 }, (_, digit) => (
            <span className="font-mono" key={digit}>
              {digit}
            </span>
          ))}
        </Example>
        <Example title="Weekdays">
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
        <Example title="Colors">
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
    </main>
  );
}
export type Page = typeof Page;
