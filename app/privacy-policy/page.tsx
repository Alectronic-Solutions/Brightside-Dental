import type { Metadata } from "next";
import { PlainPage } from "@/components/sections/PlainPage";
import { PRACTICE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Brightside Dental is a fictional practice. The appointment form on this demo site does not send or save anything.",
  alternates: { canonical: "/privacy-policy" },
};

const SECTIONS = [
  {
    title: "What this policy covers",
    content: (
      <p>
        {PRACTICE.name} is a made-up dental office. This website is a demo built by Alectronic Solutions, so there is no practice behind it and no patient records.
      </p>
    ),
  },
  {
    title: "The appointment form",
    content: (
      <p>
        The form on the contact page is a working example. What you type stays in your browser, is never sent or saved, and is gone when you close or reload the page. Please use made-up details anyway.
      </p>
    ),
  },
  {
    title: "The AI chat",
    content: (
      <p>
        Questions you type into the chat go to a service run by Alectronic Solutions on Cloudflare, where an AI model writes the answer. The messages are not saved. To stop abuse, the service counts messages for the day under a scrambled version of your IP address, then wipes the count. Please don&apos;t type health details or anything private.
      </p>
    ),
  },
  {
    title: "Phone and email",
    content: (
      <p>
        The phone number and email address shown here are placeholders. They do not reach anyone.
      </p>
    ),
  },
  {
    title: "Who else handles it",
    content: (
      <p>
        The company that hosts this site receives standard technical information, such as your IP address and browser type, when you load a page. The map link on the contact page opens Google Maps, which has its own privacy policy.
      </p>
    ),
  },
  {
    title: "Cookies and tracking",
    content: (
      <p>
        This website does not use advertising cookies, analytics trackers, or tracking pixels.
      </p>
    ),
  },
  {
    title: "On a real site",
    content: (
      <p>
        A real dental office would use this page to explain what it collects, who it shares it with, how long it keeps it, and how to ask for a copy or a deletion.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PlainPage
      title="Privacy Policy"
      subtitle="This is a demo site. The form sends nothing, and the AI chat does not save what you type."
      sections={SECTIONS}
    />
  );
}
