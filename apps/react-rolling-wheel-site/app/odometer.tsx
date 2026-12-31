"use client";

import React from "react";
import { RollingNumber } from "react-rolling-wheel";
import { Button } from "@base-ui/react";
import { Dices } from "lucide-react";
import { ExampleDialog } from "./example-dialog";

const odometerClassName =
  "gap-[0.036em] overflow-clip rounded-[0.1em] bg-[#050506] align-middle font-mono text-[min(16vw,8.2rem)] leading-[1.06] font-semibold in-[dialog]:text-[min(15vw,5.6rem)] [--rolling-wheel-view:1.95] [--rolling-wheel-mask:none] [--rolling-wheel-perspective:7em] [&_rolling-wheel]:relative [&_rolling-wheel]:w-[0.805em] [&_rolling-wheel>*]:bg-card [&_rolling-wheel>*]:text-shadow-[0_0.025em_0.04em_var(--color-shade)] [&>rolling-wheel:last-child>*]:bg-primary [&>rolling-scroller:last-child_rolling-wheel>*]:bg-primary [&>rolling-wheel:last-child>*]:text-background [&>rolling-scroller:last-child_rolling-wheel>*]:text-background [&>rolling-wheel:last-child>*]:text-shadow-none [&>rolling-scroller:last-child_rolling-wheel>*]:text-shadow-none [&_rolling-wheel]:after:pointer-events-none [&_rolling-wheel]:after:absolute [&_rolling-wheel]:after:inset-0 [&_rolling-wheel]:after:shadow-[inset_0_0_0.065em_var(--color-shade)] [&_rolling-wheel]:after:bg-[linear-gradient(#000e,#0000006b_23%,#ffffff17_45%,transparent_62%,#0008_80%,#000e)]";

const start = 123987;

const formatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
  maximumSignificantDigits: 2,
  signDisplay: "always",
  useGrouping: false,
});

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
          {formatter.format(step)}
        </button>
      ))}
      <Button
        className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-primary px-[clamp(8px,3.4vw,22px)] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-background outline outline-line"
        onClick={() => setValue(Math.floor(Math.random() * 1000000))}
        type="button"
      >
        <Dices />
        Random
      </Button>
    </div>
  );
  return (
    <section
      aria-label="Odometer demo"
      className="group/demo flex flex-col items-center pbs-[clamp(48px,7vw,76px)] pbe-[clamp(26px,4vw,48px)]"
    >
      <ExampleDialog
        preview={
          <div className="cursor-pointer rounded-[clamp(14px,2vw,22px)] bg-odometer-housing p-[clamp(8px,1.4vw,16px)] shadow-[0_12px_24px_-10px_var(--color-shade),inset_0_1px_var(--color-line)] outline outline-line">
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
    </section>
  );
}
