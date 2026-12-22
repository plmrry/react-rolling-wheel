import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { RollingWheel } from "../src/index.ts";

afterEach(cleanup);

const trees = ["Oak", "Maple", "Birch"].map((tree) => <b key={tree}>{tree}</b>);

function wheel(container: Element) {
  return container.querySelector<HTMLElement>(".rolling-wheel")!;
}

function readable(container: Element) {
  return Array.from(
    container.querySelectorAll(".rolling-wheel__face:not([aria-hidden])"),
    (face) => face.textContent,
  );
}

test("exposes only the front face to assistive technology", () => {
  const { container, rerender } = render(<RollingWheel>{trees}</RollingWheel>);
  expect(readable(container)).toEqual(["Oak"]);
  rerender(<RollingWheel index={4}>{trees}</RollingWheel>);
  expect(readable(container)).toEqual(["Maple"]);
});

test("exposes every item once with autoPlay", () => {
  const { container } = render(<RollingWheel autoPlay>{trees}</RollingWheel>);
  expect(readable(container)).toEqual(["Oak", "Maple", "Birch"]);
});

test("follows the requested direction", () => {
  const { container, rerender } = render(
    <RollingWheel direction="forward" index={2}>
      {trees}
    </RollingWheel>,
  );
  rerender(
    <RollingWheel direction="forward" index={0}>
      {trees}
    </RollingWheel>,
  );
  expect(wheel(container).style.getPropertyValue("--_position")).toBe("3");
});

test("renders nothing without children", () => {
  const { container } = render(<RollingWheel>{[]}</RollingWheel>);
  expect(container.innerHTML).toBe("");
});
