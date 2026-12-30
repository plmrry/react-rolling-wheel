"use client";

import React from "react";

export function CopyButton({ text }: { text: string }) {
  const [message, setMessage] = React.useState("");
  const timer = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <>
      <button
        aria-label="Copy install command"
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
      <span role="status">{message}</span>
    </>
  );
}
