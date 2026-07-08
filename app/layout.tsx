import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tradelens.example.com"),
  title: "TradeLens — AI-Powered Trading Journal",
  description:
    "Log trades in seconds, tag your setups and emotions, and let AI surface the patterns behind your wins and losses. The trading journal that makes you a more disciplined trader.",
  keywords: [
    "trading journal",
    "AI trading journal",
    "trade tracker",
    "trading analytics",
    "trading psychology",
  ],
  openGraph: {
    title: "TradeLens — AI-Powered Trading Journal",
    description:
      "Log trades in seconds, tag your setups and emotions, and let AI surface the patterns behind your wins and losses.",
    url: "https://tradelens.example.com",
    siteName: "TradeLens",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "TradeLens dashboard preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TradeLens — AI-Powered Trading Journal",
    description:
      "The AI-powered trading journal that makes you a more disciplined trader.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
