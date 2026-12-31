"use client";

import React from "react";
import { RollingWheelVersion2 } from "react-rolling-wheel/rolling-wheel";

const trees = [
  "1: Aspen",
  "2: Birch",
  "3: Cedar",
  "4: Cypress",
  "5: Elm",
  "6: Fir",
  "7: Juniper",
  "8: Maple",
  "9: Oak",
  "10: Pine",
];

export function Test() {
  const [value, setValue] = React.useState(0);

  return (
    <div className="mx-auto aspect-video w-70 outline outline-cyan-500">
      <RollingWheelVersion2
        aria-label="Test"
        onValueChange={setValue}
        value={value}
      >
        {trees.map((tree, index) => (
          <div className="text-center" key={index}>
            {tree}
          </div>
        ))}
      </RollingWheelVersion2>
    </div>
  );
}
