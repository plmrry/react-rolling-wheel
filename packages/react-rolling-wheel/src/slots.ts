import type { RollDirection } from "./rotation.ts";
import { roll } from "./rotation.ts";

export type NumberValue = bigint | number;

export type Trend = "auto" | "down" | "shortest" | "up";

/** Digits on the wheel at each power of ten. `{ 1: 6 }` is 0–5 in the tens. */
export type WheelSizes = Readonly<Record<number, number>>;

type SlotPhase = "enter" | "exit" | "idle";

export type DigitSlot = {
  key: string;
  kind: "digit";
  phase: SlotPhase;
  /** The power of ten this wheel shows: 0 is ones, -1 is tenths. */
  place: number;
  position: number;
  size: number;
};

export type SymbolSlot = {
  key: string;
  kind: "symbol";
  phase: SlotPhase;
  text: string;
};

export type Slot = DigitSlot | SymbolSlot;

export type NumberFormat = {
  digits: readonly string[];
  format: Intl.NumberFormat;
};

const formats = new Map<string, NumberFormat>();

/** `Intl.NumberFormat` is slow to construct, so each configuration is kept. */
export function getFormat(
  locale: Intl.LocalesArgument,
  options: Intl.NumberFormatOptions | undefined,
): NumberFormat {
  const key = JSON.stringify([String(locale), options]);
  let cached = formats.get(key);
  if (!cached) {
    const format = new Intl.NumberFormat(locale, options);
    const digit = new Intl.NumberFormat(locale, {
      numberingSystem: format.resolvedOptions().numberingSystem,
      useGrouping: false,
    });
    cached = {
      digits: Array.from({ length: 10 }, (_, i) => digit.format(i)),
      format,
    };
    formats.set(key, cached);
  }
  return cached;
}

type Token =
  | { digit: number; key: string; kind: "digit"; place: number; size: number }
  | { key: string; kind: "symbol"; text: string };

/**
 * Splits a formatted number into wheels and symbols. Keys are based on place
 * value, so the ones wheel is still the ones wheel after 99 becomes 100.
 */
export function tokenize(
  value: NumberValue,
  { digits, format }: NumberFormat,
  sizes: WheelSizes = {},
): Token[] {
  const parts = format.formatToParts(value);
  let place = 0;
  for (const part of parts) {
    if (part.type === "integer") place += Array.from(part.value).length;
  }

  const seen = new Map<string, number>();
  return parts.flatMap((part): Token[] => {
    if (part.type === "integer" || part.type === "fraction") {
      return Array.from(part.value, (char) => {
        place -= 1;
        const digit = digits.indexOf(char);
        const wanted = sizes[place] ?? 10;
        const size = digit < wanted ? wanted : 10;
        return {
          digit,
          key: `digit:${place}:${size}`,
          kind: "digit",
          place,
          size,
        };
      });
    }
    // A separator belongs to the digit on its right.
    const id =
      part.type === "group"
        ? `group:${place}:${part.value}`
        : `${part.type}:${part.value}`;
    const count = seen.get(id) ?? 0;
    seen.set(id, count + 1);
    return [{ key: `${id}:${count}`, kind: "symbol", text: part.value }];
  });
}

export function createSlots(tokens: readonly Token[], enter: boolean): Slot[] {
  const phase = enter ? "enter" : "idle";
  return tokens.map((token) =>
    token.kind === "symbol"
      ? { ...token, phase }
      : {
          key: token.key,
          kind: "digit",
          phase,
          place: token.place,
          position: token.digit,
          size: token.size,
        },
  );
}

/** Rolls the current slots to a new number, keeping leavers until they fade. */
export function updateSlots(
  current: readonly Slot[],
  tokens: readonly Token[],
  options: { direction: RollDirection; turns?: number },
): Slot[] {
  const previous = new Map(current.map((slot) => [slot.key, slot]));
  const kept = new Set(tokens.map((token) => token.key));

  const next = tokens.map((token): Slot => {
    const before = previous.get(token.key);
    if (token.kind === "symbol") {
      return { ...token, phase: before ? "idle" : "enter" };
    }
    const { digit, ...slot } = token;
    // A wheel that has just appeared rolls in from zero.
    const from = before?.kind === "digit" ? before.position : 0;
    return {
      ...slot,
      phase: before ? "idle" : "enter",
      position: roll(from, { ...options, size: token.size, target: digit }),
    };
  });

  current.forEach((slot, i) => {
    if (kept.has(slot.key)) return;
    const leaving: Slot =
      slot.kind === "symbol"
        ? { ...slot, phase: "exit" }
        : {
            ...slot,
            phase: "exit",
            position: roll(slot.position, {
              direction: options.direction,
              size: slot.size,
              target: 0,
            }),
          };
    const neighbour = current[i - 1]?.key;
    const at = next.findIndex((other) => other.key === neighbour);
    next.splice(at + 1, 0, leaving);
  });

  return next;
}

export function directionFor(
  trend: Trend,
  before: NumberValue,
  after: NumberValue,
): RollDirection {
  if (trend === "up") return "forward";
  if (trend === "down") return "backward";
  if (trend === "shortest") return "shortest";
  // Digits show the magnitude, so -3 to -5 counts up.
  const a = before < 0 ? -before : before;
  const b = after < 0 ? -after : after;
  if (b > a) return "forward";
  if (b < a) return "backward";
  return "shortest";
}
