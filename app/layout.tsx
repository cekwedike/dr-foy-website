import type { Metadata, Viewport } from "next";
import { Archivo, Ephesis, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Opening from "@/components/Opening";
import Cursor from "@/components/motion/Cursor";
import MotionProvider from "@/components/motion/MotionProvider";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { siteBuildCreditMeta } from "@/app/data/siteCredits";
import { createPageMetadata, getSiteUrl, SITE_NAME } from "@/app/lib/site-metadata";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap"
});

// His signature wordmark's typeface.
const wordmark = Ephesis({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-wordmark",
  display: "swap"
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  variable: "--font-instrument",
  display: "swap"
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000"
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: SITE_NAME,
  ...createPageMetadata("home"),
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: [{ url: "/images/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"]
  },
  other: siteBuildCreditMeta
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${wordmark.variable}`}>
      <body className="bg-black font-sans text-white">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll />
          <Opening />
          <Navbar />
          <div id="main">{children}</div>
          <Footer />
        </MotionProvider>
        <div className="grain" aria-hidden />
        <Cursor />
      </body>
    </html>
  );
}
