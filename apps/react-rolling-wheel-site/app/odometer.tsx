"use client";

import React from "react";
import * as d3 from "d3";
import { ScrollingWheel } from "react-rolling-wheel/scrolling-wheel";

const formatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
  maximumSignificantDigits: 2,
  signDisplay: "always",
  useGrouping: false,
});

export function Odometer() {
  const [index, setIndex] = React.useState(0);

  const children = d3.range(67).map((digit) => (
    <div className="text-center" key={digit}>
      {digit}
    </div>
  ));

  const controls = (
    <div className="mbs-[clamp(28px,4vw,38px)] flex items-center gap-[clamp(6px,1.8vw,10px)] in-[dialog]:mbs-3 in-[dialog]:flex-wrap in-[dialog]:justify-center in-[dialog]:max-[481px]:[&>button]:px-1.5 max-[366px]:[&>button]:px-2">
      {[-1, 1].map((step) => (
        <button
          className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-card px-[clamp(8px,3.4vw,22px)] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold shadow-[0_2px_3px_var(--color-shade)] outline outline-line active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45"
          key={step}
          onClick={() => setIndex((i) => i + step)}
          type="button"
        >
          {formatter.format(step)}
        </button>
      ))}
    </div>
  );
  return (
    <section
      aria-label="Odometer demo"
      className="group/demo flex flex-col items-center pbs-[clamp(48px,7vw,76px)] pbe-[clamp(26px,4vw,48px)]"
    >
      <div className="h-20 w-10 cursor-pointer outline outline-amber-500">
        <ScrollingWheel
          index={index}
          onIndexChange={(index) => {
            setIndex(index);
          }}
        >
          {children}
        </ScrollingWheel>
      </div>

      {controls}

      <div>Current index: {index}</div>

      <div>Current child: {children[index]}</div>
    </section>
  );
}
