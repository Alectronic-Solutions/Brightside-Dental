import type { Metadata } from "next";
import { PlainPage } from "@/components/sections/PlainPage";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "How this demo site is built to work with a keyboard, a screen reader, larger text and less motion.",
  alternates: { canonical: "/accessibility" },
};

const SECTIONS = [
  {
    title: "What we aim for",
    content: <p>This site is built to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. That is the standard the Americans with Disabilities Act rule for public websites uses.</p>,
  },
  {
    title: "Keyboard",
    content: <p>Menus, forms, the photo sliders and the chat all work without a mouse. A skip link at the top of every page jumps past the menu, and the focused item always has a clear outline.</p>,
  },
  {
    title: "Screen readers",
    content: <p>Pages use real headings, landmarks and labels. Photos that carry meaning have descriptions, and form errors are tied to the field that needs fixing.</p>,
  },
  {
    title: "Color and text size",
    content: <p>Text stands out from its background by at least 4.5 to 1. You can double its size, and every page fits a screen 320 pixels wide without sideways scrolling.</p>,
  },
  {
    title: "Motion",
    content: <p>The film at the top of the home page has a pause button. Everything else moves only as you scroll. If your device is set to reduce motion, the film does not play and nothing slides into place.</p>,
  },
  {
    title: "How it was checked",
    content: <p>In January 2027 every page was tested with axe, a tool that looks for accessibility mistakes, at phone and desktop sizes. The site was also used with the keyboard alone, with larger text, with high contrast colors and with reduced motion. People who use a screen reader or a magnifier every day have not tried it yet, and they may notice things these checks miss.</p>,
  },
  {
    title: "Tell us about a problem",
    content: (
      <p>
        Brightside is made up, so its phone and email don&apos;t reach anyone. Write to the people who built this demo at{" "}
        <a href="mailto:hello@alectronicsolutions.com" className="break-words text-navy underline underline-offset-4">hello@alectronicsolutions.com</a>.
      </p>
    ),
  },
];

export default function AccessibilityPage() {
  return <PlainPage title="Accessibility Statement" subtitle="How this site is built so more people can use it." sections={SECTIONS} />;
}
