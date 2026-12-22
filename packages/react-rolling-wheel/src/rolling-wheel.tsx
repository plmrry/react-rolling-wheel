"use client";

import type { ComponentProps, ReactNode } from "react";
import type { RollDirection } from "./rotation.ts";
import type { WheelTiming } from "./wheel.tsx";
import { Children, useState } from "react";
import { mod, roll } from "./rotation.ts";
import { timingVars, Wheel } from "./wheel.tsx";

export type RollingWheelProps = Omit<ComponentProps<"span">, "children"> &
  WheelTiming & {
    /** Keep turning, one face at a time, without any JavaScript timers. */
    autoPlay?: boolean;
    /** One element per face. */
    children: ReactNode;
    /** Which way to turn when `index` changes. Defaults to `"shortest"`. */
    direction?: RollDirection;
    /** Tilt the wheel and drop its window so the whole cylinder shows. */
    exposed?: boolean;
    /** The face at the front. Wraps, so it can keep counting up. */
    index?: number;
    /** Milliseconds each face is shown for with `autoPlay`. Defaults to 2000. */
    interval?: number;
    /** Hold an `autoPlay` wheel where it is. */
    paused?: boolean;
    /** Extra full turns before landing. */
    turns?: number;
  };

/** A 3D wheel with anything you like on its faces. */
export function RollingWheel({
  autoPlay = false,
  children,
  direction = "shortest",
  duration,
  easing,
  exposed = false,
  index = 0,
  interval,
  paused = false,
  style,
  turns = 0,
  ...rest
}: RollingWheelProps) {
  const items = Children.toArray(children);
  const size = items.length;
  const target = size > 0 ? mod(Math.round(index), size) : 0;
  const [state, setState] = useState({ position: target, size, target });

  let current = state;
  if (state.size !== size || state.target !== target) {
    current = {
      position:
        state.size === size
          ? roll(state.position, { direction, size, target, turns })
          : target,
      size,
      target,
    };
    setState(current);
  }

  if (size === 0) return null;

  return (
    <Wheel
      {...rest}
      data-autoplay={autoPlay ? "" : undefined}
      data-exposed={exposed ? "" : undefined}
      data-paused={paused ? "" : undefined}
      isHidden={(face) => (autoPlay ? face >= size : face !== target)}
      items={items}
      position={current.position}
      style={{
        ...timingVars({ duration, easing }),
        ...(interval !== undefined && {
          "--rolling-wheel-interval": `${interval}ms`,
        }),
        ...style,
      }}
    />
  );
}
