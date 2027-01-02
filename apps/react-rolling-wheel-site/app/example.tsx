"use client";

import React from "react";
import { ButtonWheel } from "react-rolling-wheel/button-wheel";
import { ScrollingWheel } from "react-rolling-wheel/scrolling-wheel";

const wheels = {
  button: React.memo(ButtonWheel),
  scrolling: React.memo(ScrollingWheel),
};

export function Example(props: {
  children: React.ReactNode;
  title: string;
  wheel: keyof typeof wheels;
}) {
  const DemoWheel = wheels[props.wheel];
  const [index, setIndex] = React.useState(0);
  const children = React.Children.toArray(props.children);

  return (
    <section>
      <h3 className="mbe-3 font-mono text-xs tracking-widest text-primary uppercase">
        {props.title}
      </h3>
      <div className="relative h-70 rounded-2xl border border-line bg-background-muted text-2xl leading-14 before:pointer-events-none before:absolute before:inset-x-2 before:inset-bs-1/2 before:h-14 before:-translate-y-1/2 before:rounded-lg before:bg-primary/12 before:ring-1 before:ring-primary/40 [&_rolling-wheel-row]:h-14">
        <div
          className="h-full data-[wheel=scrolling]:mask-y-from-35%"
          data-wheel={props.wheel}
        >
          <DemoWheel aria-label={props.title} onIndexChange={setIndex}>
            {props.children}
          </DemoWheel>
        </div>
      </div>
      <output
        aria-label={props.title}
        className="mbs-4 flex justify-center text-lg font-medium"
      >
        {children[index]}
      </output>
    </section>
  );
}
export type Example = typeof Example;
