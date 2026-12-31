"use client";

import React from "react";

export function CopyButton({
  label = "Copy install command",
  text,
}: {
  label?: string;
  text: string;
}) {
  const [message, setMessage] = React.useState("");
  const timer = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <>
      <button
        aria-label={label}
        className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-foreground-muted before:size-4.5 before:flex-none before:bg-current before:[mask:url(lucide-static/icons/copy.svg)_center/contain_no-repeat] active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45 data-[copied=true]:text-primary data-[copied=true]:before:mask-[url(lucide-static/icons/check.svg)]"
        data-copied={message === "Copied"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setMessage("Copied");
          } catch {
            setMessage("Select the command to copy it manually.");
          }
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setMessage(""), 3000);
        }}
        type="button"
      />
      <span
        className="absolute inset-e-0 inset-be-full z-2 bg-card px-2.5 py-1.5 empty:hidden"
        role="status"
      >
        {message}
      </span>
    </>
  );
}
