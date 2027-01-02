"use client";

import { useEffect, useState } from "react";

/** Live open or closed line, worked out in Sacramento time. */
export function OpenNow({ className, as: Tag = "p" }: { className?: string; as?: "h2" | "p" }) {
  const [text, setText] = useState("Open Monday to Friday");
  useEffect(() => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles", weekday: "short", hour: "numeric", hourCycle: "h23",
    }).formatToParts(new Date());
    const day = parts.find((p) => p.type === "weekday")?.value ?? "";
    const hour = Number(parts.find((p) => p.type === "hour")?.value);
    const close = day === "Fri" ? 14 : 17;
    const weekday = !["Sat", "Sun"].includes(day);
    if (weekday && hour < 8) setText("Closed right now. Open today at 8 AM");
    else if (weekday && hour < close) setText(`Open now until ${close - 12} PM`);
    else setText(`Closed right now. Open ${["Fri", "Sat", "Sun"].includes(day) ? "Monday" : "tomorrow"} at 8 AM`);
  }, []);
  return <Tag className={className}>{text}</Tag>;
}
