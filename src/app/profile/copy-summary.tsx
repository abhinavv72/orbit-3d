"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopySummary({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button type="button" onClick={copy} className="inline-flex min-h-10 items-center gap-2 rounded-md border border-white/20 px-4 text-sm font-semibold transition-colors hover:bg-white/5">
      {state === "copied" ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Could not copy" : "Copy summary"}</span>
    </button>
  );
}
