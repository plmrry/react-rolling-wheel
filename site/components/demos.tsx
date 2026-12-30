"use client";

import React from "react";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";

const initialMiles = 123_987;
const maxMiles = 999_999;

export function Odometer() {
  const [miles, setMiles] = React.useState(initialMiles);
  const [exposed, setExposed] = React.useState(false);
  return (
    <>
      <div className="housing">
        <RollingNumber
          aria-label="Miles"
          className="odometer"
          data-exposed={exposed}
          digits={6}
          onValueChange={setMiles}
          scrollable
          value={miles}
        />
      </div>
      <p className="hint">Scroll or swipe any digit.</p>
      <p className="sr-only" role="status">
        {miles.toLocaleString("en-US")} miles
      </p>
      <div className="controls">
        {[-1, 1, 25, 1234].map((step) => (
          <button
            disabled={miles + step < 0 || miles + step > maxMiles}
            key={step}
            onClick={() => setMiles((current) => current + step)}
            type="button"
          >
            {step > 0 ? "+" : "−"}
            {Math.abs(step).toLocaleString("en-US")}
          </button>
        ))}
        <button
          className="reset"
          onClick={() => {
            setMiles(initialMiles);
            setExposed(false);
          }}
          type="button"
        >
          Reset
        </button>
        <button
          aria-pressed={exposed}
          className="inspect"
          onClick={() => setExposed(!exposed)}
          type="button"
        >
          Look inside
        </button>
      </div>
    </>
  );
}
export type Odometer = typeof Odometer;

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

/** A scrollable wheel, turned sideways to show the scroller in front. */
export function Mechanics() {
  const [exposed, setExposed] = React.useState(true);
  const [turn, setTurn] = React.useState(-50);
  return (
    <div className="mechanics">
      <div className="stage">
        <RollingWheel
          aria-label="Scroll to turn the wheel"
          data-exposed={exposed}
          scrollable
          style={
            { "--rolling-wheel-turn": `${turn}deg` } as React.CSSProperties
          }
        >
          {Array.from("0123456789", (digit) => (
            <span key={digit}>{digit}</span>
          ))}
        </RollingWheel>
      </div>
      <div className="controls">
        <button
          aria-pressed={!exposed}
          onClick={() => setExposed(!exposed)}
          type="button"
        >
          Put it together
        </button>
        <label>
          Turn it
          <input
            disabled={!exposed}
            max={75}
            min={-75}
            onChange={(event) => setTurn(event.target.valueAsNumber)}
            type="range"
            value={turn}
          />
        </label>
      </div>
    </div>
  );
}
export type Mechanics = typeof Mechanics;

export function Trees() {
  return (
    <div className="trees">
      <RollingWheel aria-label="Tree" scrollable>
        {trees.map((tree) => (
          <span key={tree}>{tree}</span>
        ))}
      </RollingWheel>
    </div>
  );
}
export type Trees = typeof Trees;
