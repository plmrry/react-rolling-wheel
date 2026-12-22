import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { copiesFor } from "./rotation.ts";

export type WheelTiming = {
  /** Milliseconds a roll takes. Defaults to 900. */
  duration?: number | undefined;
  /** Any CSS easing function. The default overshoots slightly, then settles. */
  easing?: string | undefined;
};

type Vars = CSSProperties & Record<`--${string}`, number | string | undefined>;

export function timingVars({ duration, easing }: WheelTiming): Vars {
  return {
    ...(duration !== undefined && {
      "--rolling-wheel-duration": `${duration}ms`,
    }),
    ...(easing !== undefined && { "--rolling-wheel-easing": easing }),
  };
}

/**
 * The cylinder itself. Every face is pushed out from a shared axis and turns
 * with its drum, so the browser animates the drum and not each face.
 *
 * The last face has a drum to itself. Chromium clips the edge of a face that
 * comes after its lower neighbour in the same 3D context, and on a closed loop
 * one face always would.
 */
export function Wheel({
  className,
  isHidden,
  items,
  position,
  style,
  ...rest
}: Omit<ComponentProps<"span">, "children"> & {
  /** Whether assistive technology should skip a given face. */
  isHidden?: (face: number) => boolean;
  items: readonly ReactNode[];
  position: number;
}) {
  const faces = items.length * copiesFor(items.length);
  const vars: Vars = {
    "--_faces": faces,
    "--_position": position,
    ...style,
  };
  const face = (i: number) => (
    <span
      aria-hidden={isHidden?.(i) || undefined}
      className="rolling-wheel__face"
      key={i}
      style={{ "--_i": i } as Vars}
    >
      {items[i % items.length]}
    </span>
  );
  return (
    <span
      {...rest}
      className={["rolling-wheel", className].filter(Boolean).join(" ")}
      style={vars}
    >
      <span className="rolling-wheel__stage">
        <span className="rolling-wheel__drum">
          {Array.from({ length: faces - 1 }, (_, i) => face(i))}
        </span>
        <span className="rolling-wheel__drum">{face(faces - 1)}</span>
      </span>
    </span>
  );
}
