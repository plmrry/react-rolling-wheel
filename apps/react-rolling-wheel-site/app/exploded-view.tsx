"use client";
import React from "react";
import { Slider } from "@base-ui/react";
import * as d3 from "d3";
import { ScrollingWheel } from "react-rolling-wheel/scrolling-wheel";
import { ExampleDialog } from "./example-dialog";

function DigitSheet({ digit }: { digit: number }) {
  return (
    <div className="absolute inset-x-[-0.14em] inset-y-[-0.9lh] grid translate-z-[calc(0.06em+var(--spread)*2.25em)] items-center overflow-clip rounded-md border-[1.5px] border-primary bg-primary/12 text-primary before:h-lh before:border-y before:border-dashed before:border-primary before:bg-primary/20">
      <div className="absolute inset-x-0 inset-bs-1/2 translate-y-[calc(-50%+1lh)] text-center [&>span]:block [&>span]:h-lh">
        {[-2, -1, 0, 1, 2].map((offset) => (
          <span key={offset}>{(digit + offset + 10) % 10}</span>
        ))}
      </div>
    </div>
  );
}

function RollingWheelSpecial(props: {
  digit: number;
  onChange: (digit: number) => void;
}) {
  const [index, setIndex] = React.useState(0);
  const startDigit = (props.digit - index + 10) % 10;
  return (
    <ScrollingWheel
      aria-label={`Digit ${props.digit}. Scroll or use arrow keys to rotate.`}
      onIndexChange={(next) => {
        setIndex(next);
        props.onChange((next + startDigit) % 10);
      }}
    >
      {Array.from({ length: 10 }, (_, index) => {
        const number = (startDigit + index) % 10;
        return (
          <span
            className="rounded-sm border border-foreground-muted bg-card/83 text-foreground backface-visible! data-[selected=true]:border-current data-[selected=true]:bg-card data-[selected=true]:text-primary"
            data-selected={number === props.digit}
            key={number}
          >
            {number}
          </span>
        );
      })}
    </ScrollingWheel>
  );
}

const degreeFormatter = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "degree",
});

const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent",
});

export function ExplodedView() {
  const [rotation, setRotation] = React.useState(78);

  const [digit, setDigit] = React.useState(3);

  const min = 0;
  const max = 120;
  const nice = 5;
  const scale = d3.scaleLinear().domain([min, max]).range([0, 1]).nice(nice);
  const ticks = scale.ticks(nice);

  const slider = (
    <Slider.Root
      className="space-y-4"
      format={{
        style: "unit",
        unit: "degree",
      }}
      max={max}
      min={min}
      onValueChange={(value) => setRotation(value)}
      value={rotation}
    >
      <Slider.Label>
        Rotation: <output>{degreeFormatter.format(rotation)}</output>
      </Slider.Label>
      <Slider.Control className="relative cursor-pointer touch-none select-none">
        <Slider.Track className="h-1.5 bg-primary/50 select-none">
          <Slider.Thumb className="size-4 bg-primary select-none [border-shape:circle()]" />
        </Slider.Track>
        {ticks.map((tick) => (
          <React.Fragment key={tick}>
            <div
              className="pointer-events-none absolute -inset-y-1/2 w-px touch-none bg-current select-none"
              style={{
                insetInlineStart: percentFormatter.format(scale(tick)),
              }}
            />
            <div
              className="pointer-events-none absolute -inset-be-6 -translate-x-1/2 touch-none text-xs whitespace-nowrap select-none"
              style={{
                insetInlineStart: percentFormatter.format(scale(tick)),
              }}
            >
              {tick}
            </div>
          </React.Fragment>
        ))}
      </Slider.Control>
    </Slider.Root>
  );

  const diagram = (
    <div
      className="relative grid h-[clamp(250px,65vw,310px)] place-items-center overflow-clip rounded-2xl bg-background-lighter font-mono text-[min(11vw,50px)] font-semibold *:area-1/1 in-[dialog]:mbs-5 in-[dialog]:h-[5lh] [&_rolling-scroller]:w-full [&_rolling-scroller]:items-center [&_rolling-scroller]:[--rolling-wheel-view:5] [&_rolling-scroller>:last-child]:snap-y [&_rolling-scroller>:last-child]:snap-mandatory [&_rolling-scroller>:last-child]:rounded-2xl [&_rolling-scroller>:last-child]:-outline-offset-3 [&_rolling-scroller>rolling-wheel]:pointer-events-none! [&_rolling-scroller>rolling-wheel]:relative! [&_rolling-scroller>rolling-wheel]:h-lh! [&_rolling-scroller>rolling-wheel]:w-[1.9em]! [&_rolling-scroller>rolling-wheel]:origin-[center_center_-1.54lh]! [&_rolling-scroller>rolling-wheel]:transform-[perspective(16em)_rotateX(-17deg)_rotateY(calc(var(--spread)*-65deg))]! [&_rolling-scroller>rolling-wheel]:justify-self-center [&_rolling-scroller>rolling-wheel]:overflow-visible! [&_rolling-scroller>rolling-wheel]:[--rolling-wheel-mask:none] [&_rolling-scroller>rolling-wheel]:perspective-none! [&_rolling-scroller>rolling-wheel]:transform-3d!"
      onScrollCapture={({ currentTarget, target }) => {
        if (!(target instanceof HTMLElement)) return;
        const rows = Number(
          target.parentElement?.style.getPropertyValue("--rows"),
        );
        console.log("WHAT", rows);
        if (!rows || !target.scrollHeight) return;
        const row =
          ((target.scrollTop + target.clientHeight / 2) * rows) /
            target.scrollHeight -
          0.5;
        currentTarget.style.setProperty(
          "--offset",
          String(Math.round(row) - row),
        );
      }}
      style={
        {
          "--degrees": rotation,
          "--spread": rotation / 100,
        } as React.CSSProperties
      }
    >
      <RollingWheelSpecial digit={digit} onChange={setDigit} />
      {/* <div
        aria-hidden="true"
        className="pointer-events-none relative h-lh w-[1.9em] origin-[center_center_-1.54lh] transform-[perspective(16em)_rotateX(-17deg)_rotateY(calc(var(--spread)*-65deg))] transform-3d"
      >
        <DigitSheet digit={digit} />
      </div> */}
    </div>
  );
  return (
    <section className="mx-auto my-8 grid w-[60cqw] gap-10">
      {slider}
      <figure className="aspect-square w-full">
        <RollingWheelSpecial digit={digit} onChange={setDigit} />
      </figure>
      {/* {diagram} */}
    </section>
  );
}
