import { Example } from "./example";

export function Examples() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <Example title="Digits">
        {Array.from({ length: 10 }, (_, digit) => (
          <span className="block text-center font-mono" key={digit}>
            {digit}
          </span>
        ))}
      </Example>
      <Example title="Weekdays">
        {[
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ].map((day) => (
          <span className="block text-center font-mono" key={day}>
            {day}
          </span>
        ))}
      </Example>
      <Example title="Colors">
        {["Amber", "Coral", "Lilac", "Sky", "Mint"].map((color, index) => (
          <span
            className="flex w-28 w-full items-center justify-center gap-3 text-center font-mono"
            key={color}
          >
            <span
              className="block size-5 rounded-full"
              style={{
                backgroundColor: [
                  "#ffca45",
                  "#ff816a",
                  "#c0a7ff",
                  "#79ccff",
                  "#7be5bd",
                ][index],
              }}
            />
            {color}
          </span>
        ))}
      </Example>
    </div>
  );
}
export type Examples = typeof Examples;
