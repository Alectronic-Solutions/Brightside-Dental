"use client";

import { useSyncExternalStore } from "react";
import { isStill, onStill, setStill } from "@/lib/still";

/** Stops the opening film, on every visit. Hidden when the visitor already asks for less motion: nothing starts. */
export function StillButton({ className = "" }: { className?: string }) {
  const still = useSyncExternalStore(onStill, isStill, () => false);
  return (
    <button type="button" onClick={() => setStill(!still)} className={`still-button ${className}`}>
      {still ? "Play motion" : "Pause motion"}
    </button>
  );
}
