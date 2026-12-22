# react-rolling-wheel

Numbers that roll on real 3D wheels, for React.

Every digit is a face on a CSS 3D cylinder, and changing the number turns the
cylinder. There are no runtime dependencies.

```sh
npm install react-rolling-wheel
```

```jsx
import { RollingNumber } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

export function Total({ value }) {
  return (
    <RollingNumber
      value={value}
      format={{ style: "currency", currency: "USD" }}
    />
  );
}
```

In Next.js, import the stylesheet in your root layout. Both components are
Client Components that you can render straight from a Server Component.

## RollingNumber

One wheel per digit. Other `span` props are passed through.

| Prop         | Type                                     | Default   |                                                            |
| ------------ | ---------------------------------------- | --------- | ---------------------------------------------------------- |
| `value`      | `number \| bigint`                       |           | The number to show                                         |
| `format`     | `Intl.NumberFormatOptions`               |           | Currency, decimals, compact notation and so on             |
| `locale`     | `Intl.LocalesArgument`                   | `"en-US"` | Fixed by default so that server and browser markup match   |
| `trend`      | `"auto" \| "up" \| "down" \| "shortest"` | `"auto"`  | Which way to roll. `auto` follows the number               |
| `wheelSizes` | `{ [place]: digits }`                    | 10 digits | `{ 1: 6 }` puts 0 to 5 on the tens wheel, as a clock needs |
| `turns`      | `number`                                 | `0`       | Extra full turns before landing                            |
| `stagger`    | `number` (ms)                            | `40`      | Delay from one wheel to the next                           |
| `rollIn`     | `boolean`                                | `false`   | Roll up from zero on first appearance                      |

## RollingWheel

A single wheel with one face per child.

```jsx
<RollingWheel autoPlay>
  <span>Oak</span>
  <span>Maple</span>
  <span>Birch</span>
</RollingWheel>
```

| Prop        | Type                                    | Default      |                                   |
| ----------- | --------------------------------------- | ------------ | --------------------------------- |
| `index`     | `number`                                | `0`          | The face at the front. It wraps   |
| `direction` | `"shortest" \| "forward" \| "backward"` | `"shortest"` | Which way to turn                 |
| `autoPlay`  | `boolean`                               | `false`      | Keep turning, driven by CSS alone |
| `interval`  | `number` (ms)                           | `2000`       | Time per face with `autoPlay`     |
| `paused`    | `boolean`                               | `false`      | Hold an `autoPlay` wheel still    |
| `turns`     | `number`                                | `0`          | Extra full turns before landing   |

Give people a way to pause an `autoPlay` wheel.

## Both

| Prop       | Type          | Default |                                            |
| ---------- | ------------- | ------- | ------------------------------------------ |
| `duration` | `number` (ms) | `900`   | Length of a roll                           |
| `easing`   | CSS easing    |         | The default overshoots a little            |
| `exposed`  | `boolean`     | `false` | Tilt the wheels to show the whole cylinder |

## Styling

Set these on the component or any ancestor.

| Variable                       | Default               |                                                           |
| ------------------------------ | --------------------- | --------------------------------------------------------- |
| `--rolling-wheel-view`         | `1.7`                 | How many faces the window shows                           |
| `--rolling-wheel-face-height`  | `1.15em`              | Height of a face, and so the size of the wheel            |
| `--rolling-wheel-face`         | `none`                | Background of each face                                   |
| `--rolling-wheel-face-padding` | `0em`                 | Space either side of a face. Needs a unit                 |
| `--rolling-wheel-perspective`  | `9em`                 | Viewing distance. Smaller looks rounder                   |
| `--rolling-wheel-mask`         | a gradient            | Fade at the top and bottom. `none` gives a hard edge      |
| `--rolling-wheel-bleed`        | `1` number, `0` wheel | `1` lets the window overlap the lines around it           |
| `--rolling-wheel-delay`        | `0ms`                 | Start of the `autoPlay` cycle. Negative values skip ahead |

## Accessibility

The wheels are hidden from screen readers, which get the formatted number as
text. Nothing is announced when the number changes. If it should be, wrap it in
an `aria-live` region. With `prefers-reduced-motion`, values change without
rolling.

## Browser support

Any browser with CSS trigonometry, `overflow: clip` and
`animation-composition`: Chrome 112, Safari 16.4 and Firefox 115 or later. Where
`@starting-style` is missing, new digits appear without rolling in.

## License

MIT
