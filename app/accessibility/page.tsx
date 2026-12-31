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
    content: <p>This site is built to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.</p>,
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
    content: <p>Text is checked for contrast against its background. You can zoom to 200% without losing anything.</p>,
  },
  {
    title: "Motion",
    content: <p>The tooth on the home page moves only as you scroll. If your device is set to reduce motion, the animated transitions are turned off.</p>,
  },
  {
    title: "How it was checked",
    content: <p>Automated tests ran on phone and desktop sizes, along with keyboard checks. No one has tested it with every screen reader, so a problem could still have slipped through.</p>,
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
