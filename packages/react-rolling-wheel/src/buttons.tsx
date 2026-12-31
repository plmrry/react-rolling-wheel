import type React from "react";
import type { RollingElement } from "./index.tsx";

/** Out of sight, but still there for screen readers. */
export const visuallyHidden: React.CSSProperties = {
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  whiteSpace: "nowrap",
  width: 1,
};

/** A wheel between two buttons, which roll it the way that they point. */
function Buttons(
  props: {
    label: string;
    max?: number;
    onValueChange: (value: number) => void;
    step?: number;
    value: number;
  } & RollingElement,
) {
  const {
    children,
    label,
    max = Infinity,
    onValueChange,
    step = 1,
    value,
    ...attributes
  } = props;
  return (
    <rolling-buttons {...attributes}>
      <button
        aria-label={`${label} +${step}`}
        disabled={value + step > max}
        onClick={() => onValueChange(value + step)}
        type="button"
      />
      <rolling-wheel aria-hidden="true" data-index={0}>
        {children}
      </rolling-wheel>
      <button
        aria-label={`${label} −${step}`}
        disabled={max !== Infinity && value < step}
        onClick={() => onValueChange(value - step)}
        type="button"
      />
    </rolling-buttons>
  );
}

/** A wheel that rolls a face at a time. */
export function ButtonWheel(
  props: {
    index: number;
    onIndexChange: (index: number) => void;
  } & RollingElement,
) {
  const {
    "aria-label": label,
    "aria-valuetext": valueText,
    index,
    onIndexChange,
    style,
    ...attributes
  } = props;
  return (
    <>
      <span aria-label={label} role="status" style={visuallyHidden}>
        {valueText}
      </span>
      <Buttons
        {...attributes}
        aria-label={label}
        data-index={index}
        label={label!}
        onValueChange={onIndexChange}
        role="group"
        style={
          { "--rolling-wheel-base": index, ...style } as React.CSSProperties
        }
        value={index}
      />
    </>
  );
}

const digits = Array.from("0123456789", (digit) => (
  <span key={digit}>{digit}</span>
));

/** A number with a pair of buttons for each digit. */
export function ButtonNumber(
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
    <>
      <span aria-label={label} role="status" style={visuallyHidden}>
        {value}
      </span>
      <rolling-number
        {...attributes}
        aria-label={label}
        role="group"
        style={
          { "--rolling-number-value": value, ...style } as React.CSSProperties
        }
      >
        {Array.from({ length: wheels }, (_, i) => {
          const place = 10 ** (wheels - i - 1);
          return (
            <Buttons
              key={place}
              label={label!}
              max={10 ** wheels - 1}
              onValueChange={onValueChange}
              step={place}
              value={value}
            >
              {digits}
            </Buttons>
          );
        })}
      </rolling-number>
    </>
  );
}
