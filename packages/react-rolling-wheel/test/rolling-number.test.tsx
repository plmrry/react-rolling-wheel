import {
  cleanup,
  createEvent,
  fireEvent,
  render,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";
import { RollingNumber } from "../src/index.ts";

afterEach(cleanup);

/** What is at the front of each wheel, plus the symbols between them. */
function read(container: Element, phase = ":not([data-phase=exit])") {
  const slots = container.querySelectorAll<HTMLElement>(
    `.rolling-number__wheels > ${phase}`,
  );
  return Array.from(slots, (slot) => {
    if (!slot.matches(".rolling-wheel")) return slot.textContent;
    const position = positionOf(slot);
    const faces = slot.querySelectorAll(".rolling-wheel__face");
    const front = ((position % faces.length) + faces.length) % faces.length;
    return faces[front]?.textContent;
  }).join("");
}

function positionOf(wheel: HTMLElement) {
  return Number(wheel.style.getPropertyValue("--_position"));
}

function positions(container: Element) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      ".rolling-wheel:not([data-phase=exit])",
    ),
    positionOf,
  );
}

test("shows the formatted number on its wheels and as text", () => {
  const { container } = render(
    <RollingNumber
      format={{ currency: "USD", style: "currency" }}
      value={1234.5}
    />,
  );
  expect(read(container)).toBe("$1,234.50");
  expect(container.querySelector(".rolling-number__text")?.textContent).toBe(
    "$1,234.50",
  );
});

test("renders the same markup on the server", () => {
  const html = renderToString(<RollingNumber value={42} />);
  const { container } = render(<RollingNumber value={42} />);
  const server = document.createElement("div");
  server.innerHTML = html;
  expect(read(server)).toBe(read(container));
});

test("carries like an odometer", () => {
  const { container, rerender } = render(<RollingNumber value={199} />);
  rerender(<RollingNumber value={200} />);
  expect(positions(container)).toEqual([2, 10, 10]);
  rerender(<RollingNumber value={199} />);
  expect(positions(container)).toEqual([1, 9, 9]);
});

test("rolls by magnitude below zero", () => {
  const { container, rerender } = render(<RollingNumber value={-9} />);
  rerender(<RollingNumber value={-8} />);
  expect(positions(container)).toEqual([8]);
});

test("adds and removes wheels as the number changes length", () => {
  const { container, rerender } = render(<RollingNumber value={999} />);
  rerender(<RollingNumber value={1000} />);
  expect(read(container)).toBe("1,000");
  expect(read(container, "[data-phase=enter]")).toBe("1,");

  rerender(<RollingNumber value={999} />);
  expect(read(container)).toBe("999");
  expect(read(container, "[data-phase=exit]")).toBe("0,");

  for (const slot of container.querySelectorAll("[data-phase=exit]")) {
    const event = createEvent.transitionEnd(slot);
    Object.defineProperty(event, "propertyName", { value: "opacity" });
    fireEvent(slot, event);
  }
  expect(container.querySelector("[data-phase=exit]")).toBeNull();
});

test("keeps a wheel that comes back while it is leaving", () => {
  const { container, rerender } = render(<RollingNumber value={10} />);
  rerender(<RollingNumber value={9} />);
  rerender(<RollingNumber value={10} />);
  expect(read(container)).toBe("10");
  expect(container.querySelector("[data-phase=exit]")).toBeNull();
});

test("rolls a six digit wheel from 59 to 00", () => {
  const props = {
    format: { minimumIntegerDigits: 2 },
    trend: "up",
    wheelSizes: { 1: 6 },
  } as const;
  const { container, rerender } = render(
    <RollingNumber {...props} value={59} />,
  );
  rerender(<RollingNumber {...props} value={0} />);
  expect(positions(container)).toEqual([6, 10]);
  expect(read(container)).toBe("00");
});

test("uses the locale's own digits and separators", () => {
  const { container, rerender } = render(
    <RollingNumber locale="ar-EG" value={1234} />,
  );
  expect(read(container)).toBe(new Intl.NumberFormat("ar-EG").format(1234));
  rerender(<RollingNumber locale="de-DE" value={1234.5} />);
  expect(read(container)).toBe("1.234,5");
});

test("copes with values that have no digits, and with bigint", () => {
  const { container, rerender } = render(<RollingNumber value={Number.NaN} />);
  expect(read(container)).toBe("NaN");
  rerender(<RollingNumber value={Infinity} />);
  expect(read(container)).toBe("∞");
  rerender(<RollingNumber value={12345678901234567890n} />);
  expect(read(container)).toBe("12,345,678,901,234,567,890");
});
