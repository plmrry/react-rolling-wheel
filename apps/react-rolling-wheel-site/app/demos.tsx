"use client";
import React from "react";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";
import { Slider } from "@base-ui/react/slider";
import dynamic from "next/dynamic";
import { ExampleDialog } from "./example-dialog";

const LinkedWheel = dynamic(() => import("./linked-wheel.tsx"));

const odometerClassName =
  "gap-[0.036em] overflow-clip rounded-[0.1em] bg-[#050506] align-middle font-mono text-[min(16vw,8.2rem)] leading-[1.06] font-semibold in-[dialog]:text-[min(15vw,5.6rem)] [--rolling-wheel-view:1.95] [--rolling-wheel-mask:none] [--rolling-wheel-perspective:7em] [&_rolling-wheel]:relative [&_rolling-wheel]:w-[0.805em] [&_rolling-wheel>*]:bg-card [&_rolling-wheel>*]:text-shadow-[0_0.025em_0.04em_var(--color-shade)] [&>rolling-wheel:last-child>*]:bg-primary [&>rolling-scroller:last-child_rolling-wheel>*]:bg-primary [&>rolling-buttons:last-child_rolling-wheel>*]:bg-primary [&>rolling-wheel:last-child>*]:text-background [&>rolling-scroller:last-child_rolling-wheel>*]:text-background [&>rolling-buttons:last-child_rolling-wheel>*]:text-background [&>rolling-wheel:last-child>*]:text-shadow-none [&>rolling-scroller:last-child_rolling-wheel>*]:text-shadow-none [&>rolling-buttons:last-child_rolling-wheel>*]:text-shadow-none [&_rolling-wheel]:after:pointer-events-none [&_rolling-wheel]:after:absolute [&_rolling-wheel]:after:inset-0 [&_rolling-wheel]:after:shadow-[inset_0_0_0.065em_var(--color-shade)] [&_rolling-wheel]:after:bg-[linear-gradient(#000e,#0000006b_23%,#ffffff17_45%,transparent_62%,#0008_80%,#000e)]";

const start = 123987;
const examples = ["Digits", "Words", "Linked"] as const;
const trees = [
  "Oak",
  "Maple",
  "Birch",
  "Cedar",
  "Willow",
  "Pine",
  "Aspen",
  "Redwood",
  "Cypress",
  "Elm",
  "Spruce",
  "Juniper",
];

function Examples({
  change,
  value,
}: {
  change: (n: number) => void;
  value: number;
}) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [tree, setTree] = React.useState(3);
  const [mode, setMode] = React.useState<(typeof examples)[number] | null>(
    null,
  );
  return (
    <>
      <button
        aria-haspopup="dialog"
        className="mbs-3.5 flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] text-[clamp(0.92rem,3.8vw,1rem)] font-normal text-foreground-muted before:size-4.5 before:flex-none before:bg-current before:[mask:url(lucide-static/icons/move-vertical.svg)_center/contain_no-repeat] after:size-4 after:flex-none after:bg-current after:[mask:url(lucide-static/icons/arrow-up-right.svg)_center/contain_no-repeat] hover:text-primary active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45"
        onClick={() => {
          dialog.current?.showModal();
          setMode("Digits");
        }}
        type="button"
      >
        Scroll examples
      </button>
      <dialog
        aria-labelledby="examples-title"
        className="m-auto max-h-[92dvh] w-[min(94vw,34rem)] rounded-[20px] bg-background p-[clamp(16px,4vw,28px)] text-foreground outline outline-line backdrop:bg-shade backdrop:backdrop-blur-[7px]"
        onClose={() => setMode(null)}
        ref={dialog}
      >
        <div className="flex items-center justify-between">
          <h2
            className="font-serif text-[1.6rem] leading-[1.12] font-normal tracking-[-0.035em]"
            id="examples-title"
          >
            Scroll examples
          </h2>
          <button
            aria-label="Close examples"
            className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-card text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-foreground-muted shadow-[0_2px_3px_var(--color-shade)] outline outline-line before:size-4.5 before:flex-none before:bg-current before:[mask:url(lucide-static/icons/x.svg)_center/contain_no-repeat] active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45"
            onClick={() => dialog.current?.close()}
            type="button"
          />
        </div>
        <div className="mbs-5 flex items-center gap-2">
          {examples.map((name) => (
            <button
              aria-pressed={name === mode}
              className="flex min-h-11 min-w-11 flex-1 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-card px-[clamp(8px,3.4vw,22px)] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold shadow-[0_2px_3px_var(--color-shade)] outline outline-line active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45 aria-pressed:bg-primary aria-pressed:text-background"
              key={name}
              onClick={() => setMode(name)}
              type="button"
            >
              {name}
            </button>
          ))}
        </div>
        <div className="mbs-4 grid min-h-55 place-items-center max-[481px]:min-h-[42vw]">
          {mode === "Digits" && (
            <RollingNumber
              aria-label="Counter"
              className={odometerClassName}
              digits={6}
              onValueChange={change}
              scrollable
              value={value}
            />
          )}
          {mode === "Words" && (
            <RollingWheel
              aria-label="Tree"
              aria-valuetext={trees[tree]}
              className="text-center text-[38px] leading-[1.5] text-primary [--rolling-wheel-view:3]"
              index={tree}
              onIndexChange={setTree}
              scrollable
            >
              {trees.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </RollingWheel>
          )}
          {mode === "Linked" && <LinkedWheel />}
        </div>
        <p className="mbs-3.5 max-w-[24em] text-[1.08rem] leading-[1.55] text-pretty text-foreground-muted in-[dialog]:mx-auto in-[dialog]:text-center in-[dialog]:text-base in-[dialog]:leading-[1.55]">
          {mode === "Digits"
            ? "Swipe any digit to change the counter."
            : mode === "Words"
              ? `Swipe up or down to pick a tree. You picked ${trees[tree]}.`
              : "Scroll the left panel to turn the wheel."}
        </p>
      </dialog>
    </>
  );
}
export function Odometer() {
  const [value, setValue] = React.useState(start);
  const controls = (
    <div className="mbs-[clamp(28px,4vw,38px)] flex items-center gap-[clamp(6px,1.8vw,10px)] in-[dialog]:mbs-3 in-[dialog]:flex-wrap in-[dialog]:justify-center in-[dialog]:max-[481px]:[&>button]:px-1.5 max-[366px]:[&>button]:px-2">
      {[-1, 1, 25].map((step) => (
        <button
          className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-card px-[clamp(8px,3.4vw,22px)] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold shadow-[0_2px_3px_var(--color-shade)] outline outline-line active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45"
          disabled={value + step < 0 || value + step > 999999}
          key={step}
          onClick={() => setValue(value + step)}
          type="button"
        >
          {step < 0 ? "−" : "+"}
          {Math.abs(step)}
        </button>
      ))}
      <button
        className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-primary px-[clamp(8px,3.4vw,22px)] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-background shadow-[0_2px_3px_var(--color-shade)] outline outline-line before:size-4.5 before:flex-none before:bg-current before:[mask:url(lucide-static/icons/dices.svg)_center/contain_no-repeat] active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45 in-[dialog]:max-[481px]:before:hidden max-[366px]:before:hidden"
        onClick={() => setValue(Math.floor(Math.random() * 1000000))}
        type="button"
      >
        Random
      </button>
      <button
        aria-label="Reset counter"
        className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-card text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-foreground-muted shadow-[0_2px_3px_var(--color-shade)] outline outline-line before:size-4.5 before:flex-none before:bg-current before:[mask:url(lucide-static/icons/rotate-ccw.svg)_center/contain_no-repeat] active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45"
        onClick={() => setValue(start)}
        type="button"
      />
    </div>
  );
  return (
    <section
      aria-label="Odometer demo"
      className="group/demo flex flex-col items-center border-be border-line pbs-[clamp(48px,7vw,76px)] pbe-[clamp(26px,4vw,48px)]"
    >
      <ExampleDialog
        preview={
          <div className="rounded-[clamp(14px,2vw,22px)] bg-[linear-gradient(#48494d,#242529_14%,#17181b_85%,#323337)] p-[clamp(8px,1.4vw,16px)] shadow-[0_12px_24px_-10px_var(--color-shade),inset_0_1px_var(--color-line)] outline outline-line">
            <RollingNumber
              ariaMode="status"
              className={odometerClassName}
              digits={6}
              value={value}
            />
          </div>
        }
        title="Odometer"
      >
        <div className="mbs-4 grid min-h-55 place-items-center max-[481px]:min-h-[42vw]">
          <RollingNumber
            aria-label="Counter"
            className={odometerClassName}
            digits={6}
            onValueChange={setValue}
            scrollable
            value={value}
          />
        </div>
        {controls}
        <p className="mbs-3.5 max-w-[24em] text-[1.08rem] leading-[1.55] text-pretty text-foreground-muted in-[dialog]:mx-auto in-[dialog]:text-center in-[dialog]:text-base in-[dialog]:leading-[1.55]">
          Swipe any digit to change the counter.
        </p>
      </ExampleDialog>
      {controls}
      <Examples change={setValue} value={value} />
    </section>
  );
}

function Version(props: {
  children: string;
  title: string;
  version: "buttons" | "scrollable";
}) {
  const [value, setValue] = React.useState(1987);
  const shared = {
    "aria-label": props.title,
    className: `${odometerClassName} text-[min(16vw,5.5rem)]!`,
    digits: 4,
    onValueChange: setValue,
    value,
  };
  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl bg-card/40 px-4 py-6 text-center outline outline-line">
      <div>
        <h3 className="text-[1.15rem] font-semibold">{props.title}</h3>
        <p className="mbs-1.5 text-pretty text-foreground-muted">
          {props.children}
        </p>
      </div>
      <div className="grid flex-1 place-items-center">
        {props.version === "buttons" ? (
          <RollingNumber {...shared} buttons />
        ) : (
          <RollingNumber {...shared} scrollable />
        )}
      </div>
    </div>
  );
}

export function Versions() {
  return (
    <section className="border-be border-line py-[clamp(36px,6vw,64px)]">
      <h2 className="font-serif text-[clamp(1.8rem,4vw,2.25rem)] leading-[1.12] font-normal tracking-[-0.035em]">
        Two versions
      </h2>
      <div className="mbs-6 grid gap-4 min-[740px]:grid-cols-2">
        <Version title="Infinite scroll" version="scrollable">
          Swipe or scroll any digit. It never runs out.
        </Version>
        <Version title="Buttons" version="buttons">
          Press an arrow to roll its digit by one.
        </Version>
      </div>
    </section>
  );
}

function faces(digit: number, startDigit = 0) {
  return Array.from({ length: 10 }, (_, index) => {
    const number = (startDigit + index) % 10;
    return (
      <span
        className="rounded-sm border border-foreground-muted bg-card/83 text-foreground backface-visible! data-[selected=true]:border-current data-[selected=true]:bg-card data-[selected=true]:text-primary"
        data-selected={number === digit}
        key={number}
      >
        {number}
      </span>
    );
  });
}

function DigitSheet({ digit }: { digit: number }) {
  return (
    <div className="absolute -inset-x-[0.14em] -inset-y-[0.9lh] grid translate-z-[calc(0.06em+var(--spread)*2.25em)] items-center overflow-clip rounded-md border-[1.5px] border-primary bg-primary/12 text-primary before:h-lh before:border-y before:border-dashed before:border-primary before:bg-primary/20">
      <div className="absolute inset-x-0 inset-bs-1/2 translate-y-[calc(-50%+var(--offset,0)*1lh)] text-center [&>span]:block [&>span]:h-lh">
        {[-2, -1, 0, 1, 2].map((offset) => (
          <span key={offset}>{(digit + offset + 10) % 10}</span>
        ))}
      </div>
    </div>
  );
}

function ScrollableCylinder(props: {
  digit: number;
  onChange: (digit: number) => void;
}) {
  const [index, setIndex] = React.useState(0);
  const startDigit = (props.digit - index + 10) % 10;
  return (
    <RollingWheel
      aria-label={`Digit ${props.digit}. Scroll or use arrow keys to rotate.`}
      onIndexChange={(next) => {
        setIndex(next);
        props.onChange((next + startDigit) % 10);
      }}
      scrollable
    >
      {faces(props.digit, startDigit)}
    </RollingWheel>
  );
}

export function Mechanics() {
  const [spread, setSpread] = React.useState(78);
  const separation = (
    <label className="mbs-4 flex flex-wrap items-center gap-5 font-semibold text-foreground in-[dialog]:justify-between">
      Rotate
      <input
        className="h-11 max-w-56 min-w-0 flex-1 cursor-pointer accent-primary"
        max={100}
        min={0}
        onChange={(e) => setSpread(e.target.valueAsNumber)}
        type="range"
        value={spread}
      />
      <Slider.Root defaultValue={25}>
        <Slider.Control className="flex w-56 touch-none items-center py-3 select-none">
          <Slider.Track className="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
            <Slider.Indicator className="bg-neutral-950 select-none dark:bg-white" />
            <Slider.Thumb
              aria-label="Volume"
              className="size-4 border border-neutral-950 bg-white select-none has-focus-visible:outline-neutral-950 dark:border-white dark:bg-neutral-950 dark:has-focus-visible:outline-white"
            />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </label>
  );
  const [digit, setDigit] = React.useState(3);
  const style = { "--spread": spread / 100 } as React.CSSProperties;
  const diagram = (
    <div
      className="relative grid h-[clamp(250px,65vw,310px)] place-items-center overflow-clip rounded-2xl bg-white/2 bg-[radial-gradient(circle,var(--color-line)_1px,transparent_1.2px)] bg-size-[16px_16px] bg-center font-mono text-[min(11vw,50px)] leading-[1.18] font-semibold in-[dialog]:mbs-5 in-[dialog]:h-[5lh] [&_rolling-scroller]:w-full [&_rolling-scroller]:items-center [&_rolling-scroller]:[--rolling-wheel-view:5] [&_rolling-scroller>:last-child]:snap-y [&_rolling-scroller>:last-child]:snap-mandatory [&_rolling-scroller>:last-child]:rounded-2xl [&_rolling-scroller>:last-child]:-outline-offset-3 [&_rolling-scroller>rolling-wheel]:pointer-events-none! [&_rolling-scroller>rolling-wheel]:relative! [&_rolling-scroller>rolling-wheel]:h-lh! [&_rolling-scroller>rolling-wheel]:w-[1.9em]! [&_rolling-scroller>rolling-wheel]:origin-[center_center_-1.54lh]! [&_rolling-scroller>rolling-wheel]:transform-[perspective(16em)_translateX(calc(var(--spread)*0.65em))_rotateX(-17deg)_rotateY(calc(var(--spread)*-65deg))]! [&_rolling-scroller>rolling-wheel]:justify-self-center [&_rolling-scroller>rolling-wheel]:overflow-visible! [&_rolling-scroller>rolling-wheel]:[--rolling-wheel-mask:none] [&_rolling-scroller>rolling-wheel]:perspective-none! [&_rolling-scroller>rolling-wheel]:transform-3d! [&>*]:[grid-area:1/1]"
      onScrollCapture={({ currentTarget, target }) => {
        if (!(target instanceof HTMLElement)) return;
        const rows = Number(
          target.parentElement?.style.getPropertyValue("--rows"),
        );
        if (!rows || !target.scrollHeight) return;
        const row =
          ((target.scrollTop + target.clientHeight / 2) * rows) /
            target.scrollHeight -
          0.5;
        currentTarget.style.setProperty(
          "--offset",
          String(Math.round(row) - row),
        );
      }}
      style={style}
    >
      <ScrollableCylinder digit={digit} onChange={setDigit} />
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-lh w-[1.9em] origin-[center_center_-1.54lh] transform-[perspective(16em)_translateX(calc(var(--spread)*0.65em))_rotateX(-17deg)_rotateY(calc(var(--spread)*-65deg))] transform-3d"
      >
        <DigitSheet digit={digit} />
      </div>
    </div>
  );
  return (
    <section className="group/diagram grid gap-6 border-be border-line py-[clamp(36px,6vw,64px)] min-[740px]:grid-cols-[1fr_1.15fr] min-[740px]:items-center min-[740px]:gap-13.5">
      <div>
        <h2 className="font-serif text-[clamp(1.8rem,4vw,2.25rem)] leading-[1.12] font-normal tracking-[-0.035em]">
          Exploded view
        </h2>
        <p className="mbs-3.5 max-w-[24em] text-[1.08rem] leading-[1.55] text-pretty text-foreground-muted in-[dialog]:mx-auto in-[dialog]:text-center in-[dialog]:text-base in-[dialog]:leading-[1.55]">
          Scroll or swipe the diagram to spin the wheel. Each digit sits on a
          face of a 3D cylinder. A transparent scroll layer turns the wheel
          beneath it using a CSS scroll timeline.
        </p>
        {separation}
      </div>
      <ExampleDialog preview={diagram} title="Exploded view">
        {diagram}
        {separation}
        <p className="mbs-3.5 max-w-[24em] text-[1.08rem] leading-[1.55] text-pretty text-foreground-muted in-[dialog]:mx-auto in-[dialog]:text-center in-[dialog]:text-base in-[dialog]:leading-[1.55]">
          Scroll or swipe on the diagram to turn the wheel.
        </p>
      </ExampleDialog>
    </section>
  );
}
