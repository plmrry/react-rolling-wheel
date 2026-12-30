"use client";

import React from "react";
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
      className="size-[min(90vw,78dvh,35rem)] overflow-y-auto overscroll-contain rounded-3xl border border-foreground/15 bg-card text-primary shadow-2xl outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-primary"
      ref={list}
      role="list"
    >
      {numbers.map((number, index) => (
        <div
          className="grid size-full place-items-center text-[min(22vw,19dvh,8.5rem)] font-medium tracking-tight tabular-nums data-[initial=true]:[scroll-initial-target:nearest]"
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

export default function Page() {
  return (
    <div className={mono.variable}>
      <style>{`
        @keyframes focus-object {
          0%, 100% { scale: 0.92; }
          42%, 58% { scale: 1; }
        }
      `}</style>
      <main className="grid h-dvh place-items-center bg-background font-mono antialiased [--background:#090a0b] [--card:#121416] [--primary:#80f5db]">
        <ObjectIndex />
      </main>
    </div>
  );
}
