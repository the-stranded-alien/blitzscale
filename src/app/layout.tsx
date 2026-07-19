import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://blitzscale.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Blitzscale — Software Engineering Consultancy",
    template: "%s — Blitzscale",
  },
  description:
    "Blitzscale is a hands-on software consultancy that helps founders and product teams design, build, and scale software — from first commit to production scale.",
  keywords: [
    "software consultancy",
    "product engineering",
    "fractional CTO",
    "MVP development",
    "AI engineering",
    "startup engineering partner",
  ],
  openGraph: {
    title: "Blitzscale — Software Engineering Consultancy",
    description:
      "Hands-on engineering partners for founders and product teams. Senior engineers only.",
    url: siteUrl,
    siteName: "Blitzscale",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blitzscale — Software Engineering Consultancy",
    description:
      "Hands-on engineering partners for founders and product teams. Senior engineers only.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans">
        {children}
      </body>
    </html>
  );
}
