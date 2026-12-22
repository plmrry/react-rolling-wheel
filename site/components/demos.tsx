"use client";

import { useState } from "react";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";

export function Odometer() {
  const [miles, setMiles] = useState(123_987);
  const [exposed, setExposed] = useState(false);
  return (
    <>
      <div className="housing">
        <RollingNumber
          className="odometer"
          data-exposed={exposed}
          digits={6}
          value={miles}
        />
      </div>
      <div className="controls">
        {[-1, 1, 25, 1234].map((step) => (
          <button
            key={step}
            onClick={() => setMiles(Math.max(0, miles + step))}
            type="button"
          >
            {step > 0 ? "+" : "−"}
            {Math.abs(step).toLocaleString("en-US")}
          </button>
        ))}
        <button
          aria-pressed={exposed}
          onClick={() => setExposed(!exposed)}
          type="button"
        >
          Look inside
        </button>
      </div>
    </>
  );
}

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

export function Trees() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="trees">
      <RollingWheel data-paused={paused}>
        {trees.map((tree) => (
          <span key={tree}>{tree}</span>
        ))}
      </RollingWheel>
      <button onClick={() => setPaused(!paused)} type="button">
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
