"use client";

import { useEffect, useState } from "react";
import { RollingNumber } from "react-rolling-wheel";

const LIMIT = 1_000_000;
const format = {
  maximumFractionDigits: 1,
  minimumFractionDigits: 1,
  minimumIntegerDigits: 6,
  useGrouping: false,
} as const;

export function Odometer() {
  const [tenths, setTenths] = useState(1_299_987);
  const [driving, setDriving] = useState(true);
  const [exposed, setExposed] = useState(false);

  useEffect(() => {
    if (!driving) return;
    const id = setInterval(
      () => setTenths((t) => (t + 1) % (LIMIT * 10)),
      1600,
    );
    return () => clearInterval(id);
  }, [driving]);

  const add = (miles: number) =>
    setTenths((t) => Math.min(Math.max(t + miles * 10, 0), LIMIT * 10 - 1));

  return (
    <div className="dash">
      <div className="housing">
        <RollingNumber
          className="odometer"
          exposed={exposed}
          format={format}
          value={tenths / 10}
        />
      </div>
      <div className="controls">
        <button onClick={() => add(-1)} type="button">
          Back 1
        </button>
        <button onClick={() => add(1)} type="button">
          Add 1
        </button>
        <button onClick={() => add(1234)} type="button">
          Add 1,234
        </button>
        <button onClick={() => setDriving(!driving)} type="button">
          {driving ? "Pause" : "Drive"}
        </button>
        <button
          aria-pressed={exposed}
          onClick={() => setExposed(!exposed)}
          type="button"
        >
          Look inside
        </button>
      </div>
    </div>
  );
}
