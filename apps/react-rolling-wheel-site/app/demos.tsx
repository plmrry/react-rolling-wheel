"use client";
import React from "react";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";
import { Slider } from "@base-ui/react/slider";
import dynamic from "next/dynamic";
import { ExampleDialog } from "./example-dialog";

const LinkedWheel = dynamic(() => import("./linked-wheel.tsx"));

const start = 123987;
const examples = ["Digits", "Words", "Linked"] as const;
const trees = [
  "Oak",
  "Maple",
  "Birch",
  "Cedar",
  "Willow",
  "Pine",
  "Aspen",
  "Redwood",
  "Cypress",
  "Elm",
  "Spruce",
  "Juniper",
];

function Examples({
  change,
  value,
}: {
  change: (n: number) => void;
  value: number;
}) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [tree, setTree] = React.useState(3);
  const [mode, setMode] = React.useState<(typeof examples)[number] | null>(
    null,
  );
  return (
    <>
      <button
        aria-haspopup="dialog"
        className="launch"
        onClick={() => {
          dialog.current?.showModal();
          setMode("Digits");
        }}
        type="button"
      >
        Scroll examples
      </button>
      <dialog
        aria-labelledby="examples-title"
        onClose={() => setMode(null)}
        ref={dialog}
      >
        <div className="dialog-head">
          <h2 id="examples-title">Scroll examples</h2>
          <button
            aria-label="Close examples"
            className="close"
            onClick={() => dialog.current?.close()}
            type="button"
          />
        </div>
        <div className="modes">
          {examples.map((name) => (
            <button
              aria-pressed={name === mode}
              key={name}
              onClick={() => setMode(name)}
              type="button"
            >
              {name}
            </button>
          ))}
        </div>
        <div className="example">
          {mode === "Digits" && (
            <RollingNumber
              aria-label="Counter"
              className="odometer"
              digits={6}
              onValueChange={change}
              scrollable
              value={value}
            />
          )}
          {mode === "Words" && (
            <RollingWheel
              aria-label="Tree"
              aria-valuetext={trees[tree]}
              className="words"
              index={tree}
              onIndexChange={setTree}
              scrollable
            >
              {trees.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </RollingWheel>
          )}
          {mode === "Linked" && <LinkedWheel />}
        </div>
        <p>
          {mode === "Digits"
            ? "Swipe any digit to change the counter."
            : mode === "Words"
              ? `Swipe up or down to pick a tree. You picked ${trees[tree]}.`
              : "Scroll the left panel to turn the wheel."}
        </p>
      </dialog>
    </>
  );
}
export function Odometer() {
  const [value, setValue] = React.useState(start);
  const controls = (
    <div className="controls">
      {[-1, 1, 25].map((step) => (
        <button
          disabled={value + step < 0 || value + step > 999999}
          key={step}
          onClick={() => setValue(value + step)}
          type="button"
        >
          {step < 0 ? "−" : "+"}
          {Math.abs(step)}
        </button>
      ))}
      <button
        className="random"
        onClick={() => setValue(Math.floor(Math.random() * 1000000))}
        type="button"
      >
        Random
      </button>
      <button
        aria-label="Reset counter"
        className="reset"
        onClick={() => setValue(start)}
        type="button"
      />
    </div>
  );
  return (
    <section aria-label="Odometer demo" className="demo">
      <ExampleDialog
        preview={
          <div className="housing">
            <RollingNumber
              ariaMode="status"
              className="odometer"
              digits={6}
              value={value}
            />
          </div>
        }
        title="Odometer"
      >
        <div className="example">
          <RollingNumber
            aria-label="Counter"
            className="odometer"
            digits={6}
            onValueChange={setValue}
            scrollable
            value={value}
          />
        </div>
        {controls}
        <p>Swipe any digit to change the counter.</p>
      </ExampleDialog>
      {controls}
      <Examples change={setValue} value={value} />
    </section>
  );
}
function faces(digit: number, startDigit = 0) {
  return Array.from({ length: 10 }, (_, index) => {
    const number = (startDigit + index) % 10;
    return (
      <span data-selected={number === digit} key={number}>
        {number}
      </span>
    );
  });
}

function DigitSheet({ digit }: { digit: number }) {
  return (
    <div className="sheet">
      <div className="sheet-digits">
        {[-2, -1, 0, 1, 2].map((offset) => (
          <span key={offset}>{(digit + offset + 10) % 10}</span>
        ))}
      </div>
    </div>
  );
}

function ScrollableCylinder(props: {
  digit: number;
  onChange: (digit: number) => void;
}) {
  const [index, setIndex] = React.useState(0);
  const startDigit = (props.digit - index + 10) % 10;
  return (
    <RollingWheel
      aria-label={`Digit ${props.digit}. Scroll or use arrow keys to rotate.`}
      onIndexChange={(next) => {
        setIndex(next);
        props.onChange((next + startDigit) % 10);
      }}
      scrollable
    >
      {faces(props.digit, startDigit)}
    </RollingWheel>
  );
}

export function Mechanics() {
  const [spread, setSpread] = React.useState(78);
  const separation = (
    <label>
      Rotate
      <input
        max={100}
        min={0}
        onChange={(e) => setSpread(e.target.valueAsNumber)}
        type="range"
        value={spread}
      />
      <Slider.Root defaultValue={25}>
        <Slider.Control className="flex w-56 touch-none items-center py-3 select-none">
          <Slider.Track className="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
            <Slider.Indicator className="bg-neutral-950 select-none dark:bg-white" />
            <Slider.Thumb
              aria-label="Volume"
              className="size-4 border border-neutral-950 bg-white select-none has-focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:has-focus-visible:outline-white"
            />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </label>
  );
  const [digit, setDigit] = React.useState(3);
  const style = { "--spread": spread / 100 } as React.CSSProperties;
  const diagram = (
    <div
      className="diagram"
      onScrollCapture={({ currentTarget, target }) => {
        if (!(target instanceof HTMLElement)) return;
        const rows = Number(
          target.parentElement?.style.getPropertyValue("--rows"),
        );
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
      style={style}
    >
      <ScrollableCylinder digit={digit} onChange={setDigit} />
      <div aria-hidden="true" className="assembly">
        <DigitSheet digit={digit} />
      </div>
    </div>
  );
  return (
    <section className="explainer">
      <div>
        <h2>Exploded view</h2>
        <p>
          Scroll or swipe the diagram to spin the wheel. Each digit sits on a
          face of a 3D cylinder. A transparent scroll layer turns the wheel
          beneath it using a CSS scroll timeline.
        </p>
        {separation}
      </div>
      <ExampleDialog preview={diagram} title="Exploded view">
        {diagram}
        {separation}
        <p>Scroll or swipe on the diagram to turn the wheel.</p>
      </ExampleDialog>
    </section>
  );
}
