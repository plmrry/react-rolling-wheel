"use client";

import React from "react";
import type { RollingElement } from "./index.tsx";

/** Rows to keep on each side of the middle turn, so a fling has room. */
const ROOM = 30;

/** The height of a turn, and the scroll position of its first face. */
function measure(scroller: HTMLElement) {
  const faces = scroller.previousElementSibling!.childElementCount;
  const { childElementCount: rows, clientHeight, scrollHeight } = scroller;
  const turn = (faces * scrollHeight) / rows;
  return {
    start: (scrollHeight - clientHeight - turn + turn / faces) / 2,
    turn,
  };
}

function center(scroller: HTMLElement | null) {
  if (scroller) scroller.scrollTop = measure(scroller).start;
}

/** Near either end, skip back by whole turns, which look the same. */
function loop({ currentTarget: scroller }: React.UIEvent<HTMLElement>) {
  const { start, turn } = measure(scroller);
  const distance = scroller.scrollTop - start;
  if (Math.abs(distance) > start / 2 && Math.abs(distance) >= turn) {
    scroller.scrollTop = start + (distance % turn);
  }
}

/** A wheel under an invisible scroller. CSS turns one with the other. */
export function Scroller(props: RollingElement) {
  const { "aria-label": label, children, style, ...attributes } = props;
  const faces = React.Children.toArray(children).length;
  const before = faces * Math.ceil(ROOM / faces);
  const rows = before * 2 + faces;
  return (
    <rolling-scroller
      {...attributes}
      style={{ "--rows": rows, ...style } as React.CSSProperties}
    >
      <rolling-wheel data-index={0}>{children}</rolling-wheel>
      <div
        aria-label={label}
        onScroll={loop}
        ref={center}
        role="group"
        // Safari does not let the keyboard reach a scroller by itself.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        {Array.from({ length: rows }, (_, row) => (
          <span data-start={row === before || undefined} key={row} />
        ))}
      </div>
    </rolling-scroller>
  );
}
