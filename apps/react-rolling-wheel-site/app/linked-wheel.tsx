"use client";

import React from "react";
import { RollingWheel } from "react-rolling-wheel";
import { Geist_Mono } from "next/font/google";

const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

type ScrollElement = HTMLDivElement & {
  when?(
    type: "scroll",
    options: { passive: boolean },
  ): {
    subscribe(next: () => void, options: { signal: AbortSignal }): void;
  };
};

const peak = 50;
const cycle = peak * 2;
const faces = 10;
const numbers = Array.from({ length: cycle * 2 + 1 }, (_, index) =>
  Math.abs(peak - (index % cycle)),
);

function ObjectIndex() {
  const list = React.useRef<ScrollElement>(null);

  React.useLayoutEffect(() => {
    const element = list.current!;
    const controller = new AbortController();
    const { signal } = controller;
    const cycleHeight = () =>
      element.children[cycle].getBoundingClientRect().top -
      element.children[0].getBoundingClientRect().top;

    element.scrollTop = cycleHeight();

    function recenter() {
      const height = cycleHeight();
      const y = element.scrollTop;
      if (y < height * 0.4) element.scrollTop = y + height;
      else if (y > height * 1.6) element.scrollTop = y - height;
    }

    if (element.when) {
      element.when("scroll", { passive: true }).subscribe(recenter, { signal });
    } else {
      element.addEventListener("scroll", recenter, { passive: true, signal });
    }

    return () => controller.abort();
  }, []);

  return (
    <div
      aria-label="Scroll through numbers from 50 to 0 and back"
      className="size-[min(54vw,25dvh,11rem)] snap-y snap-proximity overflow-y-auto overscroll-contain rounded-3xl border border-foreground/15 bg-card shadow-2xl outline-none [scroll-timeline:--numbers] [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-primary"
      ref={list}
      role="list"
    >
      {numbers.map((number, index) => (
        <div
          className="grid size-full snap-center place-items-center data-[initial=true]:[scroll-initial-target:nearest]"
          data-initial={index === cycle}
          key={index}
          role="listitem"
        >
          <span className="motion-safe:animate-[focus-object_linear_both] motion-safe:[animation-timeline:view()]">
            {number}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Shows the same numbers as the list, turned by the list's scroll position. */
function NumberWheel() {
  return (
    <RollingWheel ariaMode="decorative" className="number-wheel" index={cycle}>
      {Array.from({ length: faces }, (_, face) => (
        <span key={face} />
      ))}
    </RollingWheel>
  );
}

export default function Page() {
  return (
    <div className={mono.variable}>
      <style>{`
        @keyframes focus-object {
          0%, 100% { scale: 0.92; }
          42%, 58% { scale: 1; }
        }

        @keyframes number-wheel {
          from { --rolling-wheel-index: 0; }
          to { --rolling-wheel-index: ${numbers.length - 1}; }
        }

        .number-wheel {
          --rolling-wheel-duration: 0s;
          --rolling-wheel-view: 2.4;
          width: 2ch;
          animation: number-wheel linear both;
          animation-timeline: --numbers;
        }

        /* Each face takes a new number while it is out of sight at the back. */
        .number-wheel > * {
          --face: calc(sibling-index() - 1);
          --row: calc(
            var(--face) +
              round((var(--rolling-wheel-index) - var(--face)) / ${faces}) * ${faces}
          );
          counter-reset: number calc(abs(${peak} - mod(var(--row), ${cycle})));
        }

        .number-wheel > *::before {
          content: counter(number);
        }
      `}</style>
      <div className="flex items-center justify-center gap-5 font-mono text-[min(12vw,10dvh,4rem)] leading-tight font-medium text-primary tabular-nums [timeline-scope:--numbers]">
        <ObjectIndex />
        <NumberWheel />
      </div>
    </div>
  );
}
