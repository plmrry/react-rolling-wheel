"use client";

import type { ComponentProps, CSSProperties, TransitionEvent } from "react";
import type { NumberValue, Slot, Trend, WheelSizes } from "./slots.ts";
import type { WheelTiming } from "./wheel.tsx";
import { useState } from "react";
import {
  createSlots,
  directionFor,
  getFormat,
  tokenize,
  updateSlots,
} from "./slots.ts";
import { timingVars, Wheel } from "./wheel.tsx";

export type RollingNumberProps = Omit<ComponentProps<"span">, "children"> &
  WheelTiming & {
    /** Tilt every wheel and drop its window so the cylinders show. */
    exposed?: boolean;
    /** Passed to `Intl.NumberFormat`. */
    format?: Intl.NumberFormatOptions;
    /**
     * Passed to `Intl.NumberFormat`. Defaults to `"en-US"` rather than the
     * runtime's locale, so the server and the browser render the same thing.
     */
    locale?: Intl.LocalesArgument;
    /** Roll up from zero when the number first appears. */
    rollIn?: boolean;
    /** Milliseconds between one wheel starting and the next. Defaults to 40. */
    stagger?: number;
    /** Which way to roll. `"auto"` follows whether the number grew or shrank. */
    trend?: Trend;
    /** Extra full turns for every wheel that moves. */
    turns?: number;
    value: NumberValue;
    /**
     * How many digits are on the wheel at each power of ten. A clock's
     * seconds want `{ 1: 6 }`, so that 59 rolls over to 00.
     */
    wheelSizes?: WheelSizes;
  };

type State = { signature: string; slots: Slot[]; value: NumberValue };

/** A formatted number with a 3D wheel for each digit. */
export function RollingNumber({
  className,
  duration,
  easing,
  exposed = false,
  format: formatOptions,
  locale = "en-US",
  rollIn = false,
  stagger,
  style,
  trend = "auto",
  turns = 0,
  value,
  wheelSizes,
  ...rest
}: RollingNumberProps) {
  const format = getFormat(locale, formatOptions);
  const signature = JSON.stringify([String(locale), formatOptions, wheelSizes]);

  const [state, setState] = useState<State>(() => ({
    signature,
    slots: createSlots(tokenize(value, format, wheelSizes), rollIn),
    value,
  }));

  let slots = state.slots;
  if (!Object.is(state.value, value) || state.signature !== signature) {
    slots = updateSlots(state.slots, tokenize(value, format, wheelSizes), {
      direction: directionFor(trend, state.value, value),
      turns,
    });
    setState({ signature, slots, value });
  }

  const remove = (key: string) => {
    setState((latest) => ({
      ...latest,
      slots: latest.slots.filter(
        (slot) => slot.key !== key || slot.phase !== "exit",
      ),
    }));
  };

  const places = slots.flatMap((slot) =>
    slot.kind === "digit" && slot.phase !== "exit" ? [slot.place] : [],
  );
  const lowest = Math.min(...places);

  return (
    <span
      {...rest}
      className={["rolling-number", className].filter(Boolean).join(" ")}
      style={{
        ...timingVars({ duration, easing }),
        ...(stagger !== undefined && {
          "--rolling-wheel-stagger": `${stagger}ms`,
        }),
        ...style,
      }}
    >
      <span className="rolling-number__text">
        {format.format.format(value)}
      </span>
      <span aria-hidden className="rolling-number__wheels">
        {slots.map((slot) => {
          const shared = {
            "data-phase": slot.phase,
            onTransitionEnd: (event: TransitionEvent) => {
              if (
                slot.phase === "exit" &&
                event.target === event.currentTarget &&
                event.propertyName === "opacity"
              ) {
                remove(slot.key);
              }
            },
          };
          if (slot.kind === "symbol") {
            return (
              <span
                {...shared}
                className="rolling-number__symbol"
                key={slot.key}
              >
                {slot.text}
              </span>
            );
          }
          return (
            <Wheel
              {...shared}
              data-exposed={exposed ? "" : undefined}
              items={format.digits.slice(0, slot.size)}
              key={slot.key}
              position={slot.position}
              style={
                {
                  "--_order": Math.max(0, slot.place - lowest),
                } as CSSProperties
              }
            />
          );
        })}
      </span>
    </span>
  );
}
