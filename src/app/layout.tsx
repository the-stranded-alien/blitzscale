import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
      className={`${spaceGrotesk.variable} ${dmSans.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
