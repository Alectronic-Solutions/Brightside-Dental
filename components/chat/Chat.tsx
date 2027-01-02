"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { PRACTICE, SERVICES } from "@/lib/constants";

const DemoChat = dynamic(() => import("./DemoChat").then((m) => m.DemoChat), { ssr: false });

const PAGES = {
  "/services": "the services page",
  "/new-patients": "the new patients page",
  "/about": "the about page",
  "/faq": "the questions page",
  "/contact": "the contact page",
  ...Object.fromEntries(SERVICES.map((s) => [`/services/${s.slug}`, `the ${s.name.toLowerCase()} page`])),
};

export function Chat() {
  // Fetched once the page has finished loading, so the chat never slows the first screen.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => setReady(true), 1000);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);
  if (!ready) return null;

  return (
    <DemoChat
      site="brightside-dental"
      name="Brightside"
      note="AI assistant for a made-up dental office. It can be wrong, and it can't book visits or give medical advice."
      greeting={`Hi, I can answer questions about visits, sample prices, insurance and hours at ${PRACTICE.name}. What would you like to know?`}
      starters={["What does a filling cost?", "I haven't been to a dentist in years", "What if I don't have insurance?"]}
      pages={PAGES}
      theme={{
        "--chat-main": "#0E1F3D",
        "--chat-on-main": "#FFFFFF",
        "--chat-paper": "#FFFFFF",
        "--chat-card": "#E3F4F0",
        "--chat-ink": "#0E1F3D",
        "--chat-line": "rgba(14, 31, 61, 0.2)",
        "--chat-radius": "0.75rem",
        "--chat-font": "var(--font-body), system-ui, sans-serif",
        "--chat-head-font": "var(--font-display), system-ui, sans-serif",
      }}
    />
  );
}
