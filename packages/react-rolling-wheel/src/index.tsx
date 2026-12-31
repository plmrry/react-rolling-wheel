import type React from "react";
import { ButtonNumber, ButtonWheel, visuallyHidden } from "./buttons.tsx";
import { ScrollableNumber, ScrollableWheel } from "./scroller.tsx";
// @ts-ignore
import "./styles.css";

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
      "rolling-buttons": RollingElement;
      "rolling-number": RollingElement;
      "rolling-scroller": RollingElement;
      "rolling-wheel": RollingElement;
    }
  }
}

type Name = { "aria-label": string } | { "aria-labelledby": string };

type Mode<Wheel extends boolean> =
  | ((
      | ((
          | { "aria-valuemax": number; ariaMode: "meter" }
          | { ariaMode: "progressbar" }
        ) &
          Name &
          (Wheel extends true ? { index: number } : unknown))
      | { ariaMode: "decorative" }
      | ({ ariaMode: "image" } & (Wheel extends true ? Name : unknown))
      | ({ ariaMode: "status" | "timer" } & (Wheel extends true
          ? { valueText: string }
          : { valueText?: string }))
      | { ariaMode: "time"; dateTime: string }
    ) & { role?: never })
  | { ariaMode?: undefined; role?: React.AriaRole };

export type AriaMode = NonNullable<Mode<false>["ariaMode"]>;

function Display(props: {
  attributes: {
    ariaMode?: AriaMode;
    "data-index"?: number;
    dateTime?: string;
    valueText?: string;
  } & RollingElement;
  children: React.ReactNode;
  element: "rolling-number" | "rolling-wheel";
  value?: number;
}) {
  const { ariaMode, dateTime, valueText, ...attributes } = props.attributes;
  const Element = props.element;
  const number = Element === "rolling-number";
  const label =
    attributes["aria-label"] ?? (number ? String(props.value) : undefined);

  if (!ariaMode || ariaMode === "image") {
    return (
      <Element
        {...attributes}
        aria-label={label}
        role={
          ariaMode ? "img" : (attributes.role ?? (label ? "img" : undefined))
        }
      >
        {props.children}
      </Element>
    );
  }

  if (ariaMode === "meter" || ariaMode === "progressbar") {
    return (
      <Element {...attributes} aria-valuenow={props.value} role={ariaMode}>
        {props.children}
      </Element>
    );
  }

  const {
    "aria-atomic": atomic,
    "aria-describedby": describedBy,
    "aria-hidden": hidden,
    "aria-label": name,
    "aria-labelledby": labelledBy,
    "aria-live": live,
    ...visual
  } = attributes;
  const Text = ariaMode === "time" ? "time" : "span";

  return (
    <>
      {ariaMode !== "decorative" && (
        <Text
          aria-atomic={atomic}
          aria-describedby={describedBy}
          aria-hidden={hidden}
          aria-label={ariaMode === "time" ? undefined : name}
          aria-labelledby={labelledBy}
          aria-live={live}
          dateTime={dateTime}
          hidden={attributes.hidden}
          lang={attributes.lang}
          role={ariaMode === "time" ? undefined : ariaMode}
          style={visuallyHidden}
        >
          {ariaMode === "time" ? name || dateTime : (valueText ?? props.value)}
        </Text>
      )}
      <Element {...visual} aria-hidden="true">
        {props.children}
      </Element>
    </>
  );
}

/**
 * Rolls through its children, or to the one at `index` if you pass it.
 * With an `aria-label`, screen readers get that in place of every face.
 * With `scrollable`, an invisible endless scroller on top turns it instead,
 * and with `index` too, it is a picker that you control.
 * With `buttons`, a button above and below roll it by a face instead.
 */
export function RollingWheel(
  props: (
    | {
        "aria-label": string;
        /** The name of the selected face, for screen readers. */
        "aria-valuetext": string;
        ariaMode?: undefined;
        buttons: true;
        index: number;
        /** Keeps counting past either end, so the wheel rolls on. */
        onIndexChange: (index: number) => void;
        role?: undefined;
        scrollable?: false;
      }
    | ({
        "aria-label": string;
        ariaMode?: undefined;
        buttons?: false;
        role?: undefined;
        scrollable: true;
      } & (
        | {
            /** The name of the selected face, for screen readers. */
            "aria-valuetext": string;
            index: number;
            onIndexChange: (index: number) => void;
          }
        | { index?: undefined; onIndexChange?: (index: number) => void }
      ))
    | ({
        buttons?: false;
        index?: number;
        onIndexChange?: undefined;
        scrollable?: false;
      } & Mode<true>)
  ) &
    Omit<RollingElement, "role">,
) {
  if (props.buttons) {
    const { buttons: _, scrollable: __, ...attributes } = props;
    return <ButtonWheel {...attributes} />;
  }
  if (props.scrollable) {
    const { buttons: _, scrollable: __, ...attributes } = props;
    return <ScrollableWheel {...attributes} />;
  }

  const {
    buttons: _,
    children,
    index,
    onIndexChange: __,
    scrollable: ___,
    style,
    ...attributes
  } = props;
  return (
    <Display
      attributes={{
        ...attributes,
        "data-index": index,
        style: {
          "--rolling-wheel-index": index,
          ...style,
        } as React.CSSProperties,
      }}
      element="rolling-wheel"
      value={index}
    >
      {children}
    </Display>
  );
}
export type RollingWheel = typeof RollingWheel;

/**
 * An odometer for whole numbers, with a wheel per digit.
 * With `scrollable`, each digit can be scrolled, and carries to the next.
 * With `buttons`, each digit has a button above and below that do the same.
 */
export function RollingNumber(
  props: (
    | ((
        | { buttons: true; scrollable?: false }
        | { buttons?: false; scrollable: true }
      ) & {
        "aria-label": string;
        ariaMode?: undefined;
        onValueChange: (value: number) => void;
        role?: undefined;
      })
    | ({
        buttons?: false;
        onValueChange?: undefined;
        scrollable?: false;
      } & Mode<false>)
  ) & { digits?: number; value: number } & Omit<RollingElement, "role">,
) {
  const wheels = Math.max(
    props.digits ?? 1,
    String(Math.trunc(props.value)).length,
  );
  if (props.buttons || props.scrollable) {
    const { buttons, digits: _, scrollable: __, ...attributes } = props;
    const Version = buttons ? ButtonNumber : ScrollableNumber;
    return <Version {...attributes} wheels={wheels} />;
  }

  const {
    buttons: ____,
    digits: _,
    onValueChange: __,
    scrollable: ___,
    style,
    value,
    ...attributes
  } = props;
  return (
    <Display
      attributes={{
        ...attributes,
        style: {
          "--rolling-number-value": value,
          ...style,
        } as React.CSSProperties,
      }}
      element="rolling-number"
      value={value}
    >
      {Array.from({ length: wheels }, (_, i) => (
        <rolling-wheel key={wheels - i}>
          {Array.from("0123456789", (digit) => (
            <span key={digit}>{digit}</span>
          ))}
        </rolling-wheel>
      ))}
    </Display>
  );
}
export type RollingNumber = typeof RollingNumber;
