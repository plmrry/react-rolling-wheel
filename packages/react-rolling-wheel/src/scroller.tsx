"use client";

import React from "react";
import { flushSync } from "react-dom";
import type { RollingElement } from "./index.tsx";

/** Rows to keep on each side of the middle turn, so a fling has room. */
const ROOM = 40;

/** Where each scroller last was, to tell how far it has moved. */
const places = new WeakMap<HTMLElement, { height: number; row: number }>();

/** The height of a row and a turn, and the scroll position of the first face. */
function measure(scroller: HTMLElement) {
  const faces = scroller.previousElementSibling!.childElementCount;
  const { clientHeight, scrollHeight } = scroller;
  const row = scrollHeight / rowsFor(faces);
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

function place(scroller: HTMLElement, at: number) {
  const { row, start } = measure(scroller);
  scroller.scrollTop = start + at * row;
  remember(scroller);
}

function center(scroller: HTMLElement | null) {
  if (scroller) place(scroller, 0);
}

/** Past the limit, skip back by whole turns, which look the same. */
function loop(scroller: HTMLElement, limit: number) {
  const { start, turn } = measure(scroller);
  const distance = scroller.scrollTop - start;
  if (Math.abs(distance) >= Math.max(turn, start * limit)) {
    scroller.scrollTop = start + (distance % turn);
  }
}

/** Rows scrolled since the last call. A resize is not a scroll, so stay put. */
function advance(scroller: HTMLElement) {
  const last = places.get(scroller);
  if (last?.height !== scroller.clientHeight) {
    // A hidden scroller has no height, and so no row.
    place(scroller, last?.row || 0);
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
  const rows = rowsFor(faces);
  const before = (rows - faces) / 2;
  const leadingSingles = (before - 1) % 3;
  const targets: React.ReactNode[] = [];
  for (let row = 0; row < rows;) {
    const triple = row >= leadingSingles && row + 2 < rows;
    targets.push(
      <span
        data-start={(triple ? row + 1 : row) === before || undefined}
        data-triple={triple || undefined}
        key={row}
      />,
    );
    row += triple ? 3 : 1;
  }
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
      {targets}
    </div>
  );
}

const rowsFor = (faces: number) => faces * (2 * Math.ceil(ROOM / faces) + 1);

const wrap = (index: number, faces: number) =>
  ((index % faces) + faces) % faces;

/**
 * A wheel under an invisible scroller. CSS turns one with the other. With an
 * `index`, the scroller only turns the wheel from there, as a digit does.
 */
export function ScrollableWheel(
  props: {
    index?: number;
    onIndexChange?: (index: number) => void;
  } & RollingElement,
) {
  const {
    "aria-label": label,
    "aria-valuetext": valueText,
    children,
    index,
    onIndexChange,
    style,
    ...attributes
  } = props;
  const faces = React.Children.toArray(children).length;
  if (!faces) return null;
  const controlled = index !== undefined;
  return (
    <rolling-scroller
      {...attributes}
      data-index={index}
      style={
        {
          "--rolling-wheel-base": index,
          "--rows": rowsFor(faces),
          ...style,
        } as React.CSSProperties
      }
    >
      <rolling-wheel
        aria-hidden={controlled ? "true" : undefined}
        data-index={0}
      >
        {children}
      </rolling-wheel>
      <Rows
        aria-label={label}
        {...(controlled && {
          "aria-valuemax": faces - 1,
          "aria-valuemin": 0,
          "aria-valuenow": wrap(index, faces),
          "aria-valuetext": valueText,
          role: "spinbutton",
        })}
        faces={faces}
        onScroll={({ currentTarget: scroller }) => {
          if (controlled) scroller.dataset["scrolling"] = "";
          if (!onIndexChange) return loop(scroller, 0.75);
          const rows = advance(scroller);
          if (rows % faces === 0) return;
          const from = controlled ? index + rows : places.get(scroller)!.row;
          flushSync(() => onIndexChange(wrap(from, faces)));
        }}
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
                const next = within(
                  value + rows * place,
                  place * 10,
                  10 ** wheels,
                );
                flushSync(() => onValueChange(next));
              }}
              role="spinbutton"
            />
          </rolling-scroller>
        );
      })}
    </rolling-number>
  );
}
