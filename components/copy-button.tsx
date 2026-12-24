"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState("Copy biography");
  return (
    <button
      type="button"
      className="button cursor-pointer"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setStatus("Copied");
        } catch {
          setStatus("Select the text to copy it");
        }
        setTimeout(() => setStatus("Copy biography"), 2500);
      }}
    >
      <span aria-live="polite">{status}</span>
    </button>
  );
}
