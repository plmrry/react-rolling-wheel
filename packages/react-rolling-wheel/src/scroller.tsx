"use client";

import React from "react";
import type { RollingElement } from "./index.tsx";

/** Rows to keep on each side of the middle turn, so a fling has room. */
const ROOM = 40;

/** Where each scroller last was, to tell how far it has moved. */
const places = new WeakMap<HTMLElement, { height: number; row: number }>();

/** The height of a row and a turn, and the scroll position of the first face. */
function measure(scroller: HTMLElement) {
  const faces = scroller.previousElementSibling!.childElementCount;
  const { childElementCount: rows, clientHeight, scrollHeight } = scroller;
  const row = scrollHeight / rows;
  const turn = faces * row;
  return { row, start: (scrollHeight - clientHeight - turn + row) / 2, turn };
}

function remember(scroller: HTMLElement) {
  const { row, start } = measure(scroller);
  places.set(scroller, {
    height: scroller.clientHeight,
    row: Math.round((scroller.scrollTop - start) / row),
  });
}

function center(scroller: HTMLElement | null) {
  if (!scroller) return;
  scroller.scrollTop = measure(scroller).start;
  remember(scroller);
}

/** Past the limit, skip back by whole turns, which look the same. */
function loop(scroller: HTMLElement, limit: number) {
  const { start, turn } = measure(scroller);
  const distance = scroller.scrollTop - start;
  if (Math.abs(distance) >= Math.max(turn, start * limit)) {
    scroller.scrollTop = start + (distance % turn);
  }
}

/** Rows scrolled since the last call. A resize is not a scroll. */
function advance(scroller: HTMLElement) {
  const last = places.get(scroller);
  if (last?.height !== scroller.clientHeight) {
    center(scroller);
    return 0;
  }
  remember(scroller);
  const rows = places.get(scroller)!.row - last.row;
  loop(scroller, 0.75);
  remember(scroller);
  return rows;
}

/** Loop once the scroll settles, because skipping can cut a fling short. */
function settle({ currentTarget: scroller }: React.UIEvent<HTMLElement>) {
  delete scroller.dataset["scrolling"];
  loop(scroller, 0);
  remember(scroller);
}

/** An invisible scroller to lay over a wheel, with a row for each face. */
function Rows(
  props: { faces: number } & Omit<React.ComponentProps<"div">, "children">,
) {
  const { faces, ...attributes } = props;
  const before = faces * Math.ceil(ROOM / faces);
  return (
    <div
      role="group"
      {...attributes}
      onScrollEnd={settle}
      ref={center}
      // Safari does not let the keyboard reach a scroller by itself.
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
    >
      {Array.from({ length: before * 2 + faces }, (_, row) => (
        <span data-start={row === before || undefined} key={row} />
      ))}
    </div>
  );
}

const rowsFor = (faces: number) => faces * (2 * Math.ceil(ROOM / faces) + 1);

/** A wheel under an invisible scroller. CSS turns one with the other. */
export function ScrollableWheel(props: RollingElement) {
  const { "aria-label": label, children, style, ...attributes } = props;
  const faces = React.Children.toArray(children).length;
  return (
    <rolling-scroller
      {...attributes}
      style={{ "--rows": rowsFor(faces), ...style } as React.CSSProperties}
    >
      <rolling-wheel data-index={0}>{children}</rolling-wheel>
      <Rows
        aria-label={label}
        faces={faces}
        onScroll={(event) => loop(event.currentTarget, 0.75)}
      />
    </rolling-scroller>
  );
}

const digits = Array.from("0123456789");

/**
 * Keeps `value` within the wheels. Past either end, only the scrolled digit
 * goes round, as there is nothing to carry to.
 */
function within(value: number, turn: number, total: number) {
  if (value < 0) return value + turn * Math.ceil(-value / turn);
  if (value < total) return value;
  return value - turn * Math.ceil((value - total + 1) / turn);
}

/** A number with a scroller over each digit. */
export function ScrollableNumber(
  props: {
    onValueChange: (value: number) => void;
    value: number;
    wheels: number;
  } & RollingElement,
) {
  const {
    "aria-label": label,
    onValueChange,
    style,
    value,
    wheels,
    ...attributes
  } = props;
  return (
    <rolling-number
      {...attributes}
      aria-label={label}
      role="group"
      style={
        {
          "--rolling-number-value": value,
          "--rows": rowsFor(10),
          ...style,
        } as React.CSSProperties
      }
    >
      {Array.from({ length: wheels }, (_, i) => {
        const place = 10 ** (wheels - i - 1);
        return (
          <rolling-scroller key={place}>
            <rolling-wheel aria-hidden="true" data-index={0}>
              {digits.map((digit) => (
                <span key={digit}>{digit}</span>
              ))}
            </rolling-wheel>
            <Rows
              aria-label={`${label} ×${place}`}
              aria-valuemax={9}
              aria-valuemin={0}
              aria-valuenow={Math.floor(value / place) % 10}
              faces={10}
              onScroll={({ currentTarget: scroller }) => {
                scroller.dataset["scrolling"] = "";
                const rows = advance(scroller);
                if (!rows) return;
                // Set the value now, so that it lands in the same frame as the
                // scroll. React catches up when it renders.
                const number = scroller.parentElement!.parentElement!.style;
                const next = within(
                  Number(number.getPropertyValue("--rolling-number-value")) +
                    rows * place,
                  place * 10,
                  10 ** wheels,
                );
                number.setProperty("--rolling-number-value", String(next));
                onValueChange(next);
              }}
              role="spinbutton"
            />
          </rolling-scroller>
        );
      })}
    </rolling-number>
  );
}
