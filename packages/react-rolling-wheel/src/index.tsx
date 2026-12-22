import type React from "react";

export type RollingElement = React.DetailedHTMLProps<
  {
    /** Tilt the wheel to show the whole cylinder. */
    "data-exposed"?: boolean;
    /** Hold a wheel that is rolling by itself. */
    "data-paused"?: boolean;
  } & React.HTMLAttributes<HTMLElement>,
  HTMLElement
>;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "rolling-number": RollingElement;
      "rolling-wheel": RollingElement;
    }
  }
}

/**
 * Rolls through its children, or to the one at `index` if you pass it.
 * With an `aria-label`, screen readers get that in place of every face.
 */
export function RollingWheel({
  index,
  style,
  ...props
}: { index?: number } & RollingElement) {
  return (
    <rolling-wheel
      data-index={index}
      role={props["aria-label"] ? "img" : undefined}
      style={
        { "--rolling-wheel-index": index, ...style } as React.CSSProperties
      }
      {...props}
    />
  );
}

/** An odometer for whole numbers, with a wheel per digit. */
export function RollingNumber({
  digits = 1,
  style,
  value,
  ...props
}: { digits?: number; value: number } & RollingElement) {
  const wheels = Math.max(digits, String(Math.trunc(value)).length);
  return (
    <rolling-number
      aria-label={String(value)}
      role="img"
      style={
        { "--rolling-number-value": value, ...style } as React.CSSProperties
      }
      {...props}
    >
      {Array.from({ length: wheels }, (_, i) => (
        <rolling-wheel key={wheels - i}>
          {Array.from("0123456789", (digit) => (
            <span key={digit}>{digit}</span>
          ))}
        </rolling-wheel>
      ))}
    </rolling-number>
  );
}
