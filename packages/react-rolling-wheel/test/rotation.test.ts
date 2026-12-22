import { expect, test } from "vitest";
import { copiesFor, roll } from "../src/rotation.ts";

test("rolls forward from 9 to 0 by a single face", () => {
  expect(roll(9, { direction: "forward", size: 10, target: 0 })).toBe(10);
});

test("rolls backward from 0 to 9 by a single face", () => {
  expect(roll(0, { direction: "backward", size: 10, target: 9 })).toBe(-1);
});

test("takes the shortest way round", () => {
  expect(roll(1, { direction: "shortest", size: 10, target: 8 })).toBe(-2);
  expect(roll(8, { direction: "shortest", size: 10, target: 1 })).toBe(11);
});

test("adds full turns only when the wheel moves", () => {
  const options = { direction: "forward", size: 10, turns: 2 } as const;
  expect(roll(3, { ...options, target: 4 })).toBe(24);
  expect(roll(3, { ...options, target: 3 })).toBe(3);
});

test("repeats items on small wheels", () => {
  expect([1, 2, 6, 8, 20].map(copiesFor)).toEqual([8, 4, 2, 1, 1]);
});
