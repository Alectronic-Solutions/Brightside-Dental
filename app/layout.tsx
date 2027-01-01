import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import "./globals.css";
import "./sample-bar.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PRACTICE, SITE_URL } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { Chat } from "@/components/chat/Chat";
import SampleBar from "@/components/layout/SampleBar";
import DemoNotice from "./DemoNotice";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Gabarito({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Brightside Dental | Sacramento, CA",
    template: "%s | Brightside Dental",
  },
  description:
    "Demo site for a fictional Sacramento dentist. See your tooth on screen and know the price before any work starts.",
  authors: [{ name: PRACTICE.name }],
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.ico`, sizes: "48x48" },
      { url: `${BASE_PATH}/favicon-32.png`, type: "image/png", sizes: "32x32" },
      { url: `${BASE_PATH}/favicon-16.png`, type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: `${BASE_PATH}/apple-touch-icon.png` }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: PRACTICE.name,
    title: "Brightside Dental | Sacramento, CA",
    description:
      "See your tooth on screen and know the price before any work starts. A fictional practice and demo site by Alectronic Solutions.",
    images: [
      {
        url: IMAGES.ogImage.src,
        width: IMAGES.ogImage.width,
        height: IMAGES.ogImage.height,
        alt: IMAGES.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brightside Dental | Sacramento, CA",
    description:
      "A fictional practice and demo site by Alectronic Solutions.",
    images: [IMAGES.ogImage.src],
  },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  manifest: `${BASE_PATH}/manifest.json`,
};

export const viewport: Viewport = {
  themeColor: "#137A6E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <SampleBar />
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <DemoNotice />
        <Chat />
      </body>
    </html>
  );
}
