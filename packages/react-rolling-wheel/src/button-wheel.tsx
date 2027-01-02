"use client";

import React from "react";
import "./styles.css";

const wrap = (index: number, count: number) =>
  ((index % count) + count) % count;

/** A 3D wheel between two buttons, which roll it the way that they point. */
export function ButtonWheel(props: {
  "aria-label": string;
  children?: React.ReactNode;
  index?: number;
  onIndexChange?: (index: number) => void;
}) {
  const children = React.Children.toArray(props.children);
  const count = children.length;

  // Counts on past either end, so that the last face rolls on to the first.
  const [position, setPosition] = React.useState(props.index ?? 0);

  if (!count) return null;

  if (props.index !== undefined) {
    const ahead = wrap(Math.trunc(props.index) - position, count);
    if (ahead)
      setPosition(position + (ahead > count / 2 ? ahead - count : ahead));
  }

  const selected = wrap(position, count);

  const button = (step: -1 | 1) => (
    <button
      aria-label={`${props["aria-label"]} ${step > 0 ? "+" : "−"}1`}
      onClick={() => {
        if (props.index === undefined) setPosition(position + step);
        props.onIndexChange?.(wrap(position + step, count));
      }}
      type="button"
    />
  );

  return (
    <rolling-wheel aria-label={props["aria-label"]} role="group">
      {button(1)}
      <rolling-wheel-3d
        style={{ "--rolling-wheel-position": position } as React.CSSProperties}
      >
        {children.map((child, index) => (
          <div aria-hidden={index !== selected} key={index}>
            {child}
          </div>
        ))}
      </rolling-wheel-3d>
      {button(-1)}
    </rolling-wheel>
  );
}
export type ButtonWheel = typeof ButtonWheel;
