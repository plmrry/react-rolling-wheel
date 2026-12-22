export type RollDirection = "backward" | "forward" | "shortest";

/** A wheel with fewer faces than this looks like a box, so its items repeat. */
const MIN_FACES = 8;

export function mod(value: number, size: number): number {
  return ((value % size) + size) % size;
}

/** How many times the items are laid around the wheel. */
export function copiesFor(size: number): number {
  return Math.max(1, Math.ceil(MIN_FACES / size));
}

/**
 * The next resting position of a wheel, counted in faces and never wrapped.
 * Keeping it unbounded is what lets 9 roll on to 0 rather than back through
 * every other digit.
 */
export function roll(
  position: number,
  options: {
    direction: RollDirection;
    /** Items on the wheel, before any repeats. */
    size: number;
    /** The item to land on. */
    target: number;
    /** Extra full turns before landing. */
    turns?: number;
  },
): number {
  const { direction, size, turns = 0 } = options;
  const forward = mod(options.target - position, size);
  if (forward === 0) return position;
  const backward = size - forward;
  const goForward =
    direction === "forward" ||
    (direction === "shortest" && forward <= backward);
  return goForward
    ? position + forward + turns * size
    : position - backward - turns * size;
}
