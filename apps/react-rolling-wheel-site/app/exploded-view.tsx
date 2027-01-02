"use client";
import React from "react";
import { Slider } from "@base-ui/react";
import * as d3 from "d3";
import { ScrollingWheel } from "react-rolling-wheel/scrolling-wheel";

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
