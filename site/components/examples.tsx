"use client";

import { useEffect, useState } from "react";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";

const currency = { currency: "USD", style: "currency" } as const;

export function Price() {
  const [quantity, setQuantity] = useState(4);
  return (
    <>
      <RollingNumber
        className="figure"
        format={currency}
        value={quantity * 249.5}
      />
      <div className="controls">
        <button
          aria-label="One fewer"
          disabled={quantity === 1}
          onClick={() => setQuantity(quantity - 1)}
          type="button"
        >
          −
        </button>
        <output aria-label="Quantity">{quantity}</output>
        <button
          aria-label="One more"
          onClick={() => setQuantity(quantity + 1)}
          type="button"
        >
          +
        </button>
      </div>
    </>
  );
}

const twoDigits = { minimumIntegerDigits: 2 } as const;
const sixty = { 1: 6 } as const;

export function Clock() {
  // The server can't know the visitor's time, so the clock starts at zero.
  const [time, setTime] = useState([0, 0, 0]);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime([now.getHours(), now.getMinutes(), now.getSeconds()]);
    };
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, []);

  return (
    <div className="figure clock">
      {time.map((value, i) => (
        <RollingNumber
          duration={600}
          format={twoDigits}
          key={i}
          trend="up"
          value={value}
          wheelSizes={i === 0 ? { 1: 3 } : sixty}
        />
      ))}
    </div>
  );
}

export function Spin() {
  const [value, setValue] = useState(777);
  return (
    <>
      <RollingNumber
        className="figure"
        duration={2400}
        easing="cubic-bezier(0.15, 0.9, 0.3, 1)"
        format={{ minimumIntegerDigits: 3 }}
        stagger={250}
        trend="up"
        turns={2}
        value={value}
      />
      <div className="controls">
        <button
          onClick={() => setValue(Math.floor(Math.random() * 1000))}
          type="button"
        >
          Spin
        </button>
      </div>
    </>
  );
}

const locales = [
  { label: "English", locale: "en-US" },
  { label: "Deutsch", locale: "de-DE" },
  { label: "हिन्दी", locale: "hi-IN-u-nu-deva" },
  { label: "العربية", locale: "ar-EG" },
];

export function Locales() {
  const [locale, setLocale] = useState("en-US");
  return (
    <>
      <RollingNumber className="figure" locale={locale} value={1234567.8} />
      <div className="controls">
        {locales.map((option) => (
          <button
            aria-pressed={locale === option.locale}
            key={option.locale}
            onClick={() => setLocale(option.locale)}
            type="button"
          >
            {option.label}
          </button>
        ))}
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
    <>
      <RollingWheel autoPlay className="figure trees" paused={paused}>
        {trees.map((tree) => (
          <span key={tree}>{tree}</span>
        ))}
      </RollingWheel>
      <div className="controls">
        <button onClick={() => setPaused(!paused)} type="button">
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </>
  );
}

const digits = Array.from({ length: 10 }, (_, i) => <span key={i}>{i}</span>);

export function Anatomy() {
  const [index, setIndex] = useState(3);
  return (
    <div className="anatomy">
      <RollingWheel className="drum" exposed index={index}>
        {digits}
      </RollingWheel>
      <label>
        Turn the wheel
        <input
          max={20}
          min={0}
          onChange={(event) => setIndex(Number(event.target.value))}
          type="range"
          value={index}
        />
      </label>
    </div>
  );
}
