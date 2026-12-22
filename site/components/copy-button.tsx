"use client";

import React from "react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }}
      type="button"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
