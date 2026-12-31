# react-rolling-wheel

A 3D rolling wheel for React, in modern CSS. The components are stateless, have
no dependencies, and render on the server.

```sh
npm install react-rolling-wheel
```

```jsx
import { RollingNumber, RollingWheel } from "react-rolling-wheel";
import "react-rolling-wheel/styles.css";

// Rolls through its children
<RollingWheel>
  <span>Oak</span>
  <span>Maple</span>
  <span>Birch</span>
</RollingWheel>

// Rolls to one of them
<RollingWheel index={2} aria-label="Birch">…</RollingWheel>

// Turns as you scroll it
<RollingWheel scrollable aria-label="Tree">…</RollingWheel>

// A picker
<RollingWheel
  scrollable
  aria-label="Tree"
  aria-valuetext={trees[index]}
  index={index}
  onIndexChange={setIndex}
>…</RollingWheel>

// Rolls when you press the buttons above and below it
<RollingWheel
  buttons
  aria-label="Tree"
  aria-valuetext={trees.at(index % trees.length)}
  index={index}
  onIndexChange={setIndex}
>…</RollingWheel>

// A wheel per digit
<RollingNumber value={1234} digits={6} />
```

`index` can keep counting past the last child, which keeps the wheel rolling forward.
A wheel needs at least three children. `value` is a whole number of zero or
more, and `digits` pads it with zeros.

## Scrolling

Both components accept `scrollable`, with an `aria-label` to name them.

```jsx
const trees = ["Oak", "Maple", "Birch"];
const [index, setIndex] = useState(1); // Starts at Maple

<RollingWheel
  scrollable
  aria-label="Tree"
  aria-valuetext={trees[index]}
  index={index}
  onIndexChange={setIndex}
>
  {trees.map((tree) => (
    <span key={tree}>{tree}</span>
  ))}
</RollingWheel>

<RollingNumber
  scrollable
  aria-label="Miles"
  digits={6}
  value={miles}
  onValueChange={setMiles}
/>
```

An invisible scroller lies on top of each wheel, with a row for each face. A CSS
scroll timeline turns the wheel to match, so touch, trackpads, mouse wheels and
arrow keys all work as they do in any scroller. It never ends, because it skips
back by whole turns. It keeps the scroll to itself, so leave room around it for
scrolling the page.

Pass the faces of a scrollable wheel as direct children. It takes no `ariaMode`.
`onIndexChange` reports the zero-based index whenever the face nearest the center
changes during scrolling. It wraps in both directions and does not fire on mount.

With an `index`, the wheel is a picker. It starts at that face, rolls when you set
another, and always settles on one. As with a number, update state synchronously
to accept a change, or leave `index` as it is to reject it. The wheel is a spin
button to screen readers, which read `aria-valuetext` as its value.

Without an `index`, the wheel starts at the first face, turns by itself in CSS and
snaps lightly.

Every digit of a scrollable number scrolls by itself, and carries to the digits
before it. `onValueChange` proposes a number based on the latest rendered `value`.
Update state synchronously to accept it, pass back a different value to clamp it,
or leave `value` unchanged to reject it. For example, a minutes field can use
`onValueChange={(next) => setMinutes(Math.min(next, 59))}`. Each digit is a spin
button to screen readers, and the number takes no `ariaMode`.

Add `data-exposed` to a scrollable wheel to turn it sideways and lift the
scroller off it.

## Buttons

Both components also accept `buttons`, in place of `scrollable`. Nothing scrolls,
so the page still does when you swipe over a wheel.

```jsx
<RollingNumber
  buttons
  aria-label="Miles"
  digits={6}
  value={miles}
  onValueChange={setMiles}
/>
```

Each wheel gets a button above and below it, with an arrow the way it rolls. The
top one adds. On a number, the buttons of a digit add or take away its place, such
as 100, and carry. A button is disabled when it would go below zero or need
another digit, so set `digits` to fit your largest value.

On a wheel, `onIndexChange` keeps counting past either end, so that the wheel
rolls on. Use `trees.at(index % trees.length)` to look up a face. As with
`scrollable`, leave the value unchanged to reject a press.

Style the buttons with `rolling-buttons > button`. Screen readers announce each
new value, and read the buttons as the label and the step, such as "Miles +100".

## Accessibility modes

Both components accept `ariaMode`, unless they have `scrollable` or `buttons`. Omit it to keep the default behavior.

- `image` exposes one labelled graphic. Give a wheel an accessible name.
- `decorative` hides redundant visuals from screen readers.
- `meter` measures a quantity within a range. Supply `aria-valuemax`.
- `progressbar` describes task completion, with a default range of 0 to 100.
- `timer` exposes elapsed or remaining time without announcing every tick.
- `status` politely announces changes. Use it for occasional updates.
- `time` represents a date, time or duration.

For meter and progressbar, provide `aria-label` or `aria-labelledby`. The current
value comes from `value` or `index`. Keep it within the range and use
`aria-valuetext` for units. For timer and status, supply `valueText` on wheels.
Numbers default to their numeric value.

Pass a valid HTML `datetime` string as `dateTime` in time mode. The wheel renders a visually
hidden `<time>` alongside the animation. Its text comes from `aria-label` or
defaults to the supplied value. The visual faces are hidden from screen readers.

```tsx
<RollingWheel index={1} ariaMode="time" dateTime="09:00" aria-label="9 AM">
  <span>8 AM</span>
  <span>9 AM</span>
  <span>10 AM</span>
</RollingWheel>
```

Update the index, time and label together. CSS-only rotation cannot update the
time. Use non-interactive faces.

## CSS variables

Set these on a component or anything around it. A face is as tall as the line
height.

| Variable                      | Default                 |                                           |
| ----------------------------- | ----------------------- | ----------------------------------------- |
| `--rolling-wheel-view`        | `1.7`                   | How many faces show                       |
| `--rolling-wheel-perspective` | `9em`                   | Viewing distance. Smaller looks rounder   |
| `--rolling-wheel-mask`        | a gradient              | Fade at the top and bottom, or `none`     |
| `--rolling-wheel-duration`    | `1s`, or `2s` by itself | Time for a roll, or per face              |
| `--rolling-wheel-easing`      | a slight overshoot      | Any CSS easing function                   |
| `--rolling-wheel-delay`       | `0s`                    | Start of the cycle. Negative skips ahead  |
| `--rolling-wheel-turn`        | `-38deg`                | Sideways turn of an exposed wheel         |
| `--rolling-wheel-lift`        | `1lh`                   | Gap from an exposed wheel to its scroller |

## Data attributes

| Attribute      |                                         |
| -------------- | --------------------------------------- |
| `data-paused`  | Holds a wheel that is rolling by itself |
| `data-exposed` | Tilts the wheel to show the cylinder    |

## Accessibility

- A `RollingNumber` is read as its value. Pass `aria-label` to say more, such as
  a unit. Use `ariaMode="status"` to announce changes.
- Give a `RollingWheel` with an `index` an `aria-label`. Otherwise every face is
  read.
- Offer a way to pause a wheel that rolls by itself, with `data-paused`.
- With `prefers-reduced-motion`, faces change without rolling.

## Browser support

Chrome 138, Safari 26.2 and Firefox 154, for `sibling-index()`. `scrollable`
needs Firefox 159, for scroll timelines. React 19.

## Prior art

[React Wheel Picker](https://github.com/ncdai/react-wheel-picker/) by ncdai
is an earlier example of a wheel interface for React. React Rolling Wheel uses
zero React hooks and runs almost entirely on CSS, which handles the cylinder
geometry, rotation and digit carries.

## License

MIT
