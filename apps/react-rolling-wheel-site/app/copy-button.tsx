"use client";

import { Button } from "@base-ui/react";
import { Copy, SquareCheckBig } from "lucide-react";

export function CopyButton(props: { className?: string; text: string }) {
  return (
    <Button
      className={`grid size-fit cursor-pointer touch-none rounded-md bg-background p-2 [animation-direction:alternate] [animation-duration:0.5s] [animation-fill-mode:both] [animation-iteration-count:2] [animation-name:progress] [animation-play-state:paused] [animation-timing-function:linear(0,1_30%,1)] ${props.className ?? ""}`}
      onClick={async (event) => {
        await navigator.clipboard.writeText(props.text);
        const target = event.target;
        if (!(target instanceof HTMLButtonElement)) return;
        target?.getAnimations()?.[0]?.play();
      }}
      type="button"
    >
      <Copy
        className="pointer-events-none opacity-[calc(1-var(--progress))] area-1/1"
        nonScalingStroke
      />
      <SquareCheckBig
        className="pointer-events-none opacity-(--progress) area-1/1"
        nonScalingStroke
      />
    </Button>
  );
}
