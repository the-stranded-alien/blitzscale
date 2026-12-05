import type { Metadata } from "next";
import { Archivo, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteUrl = "https://blitzscale.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Blitzscale — IT Consultancy for Founders & Product Teams",
    template: "%s — Blitzscale",
  },
  description:
    "Blitzscale is a new IT consultancy launching in 2027. Senior engineers who design, build, secure and run software, cloud and AI systems for founders and growing teams.",
  keywords: [
    "IT consultancy",
    "software development",
    "cloud infrastructure",
    "AI automation",
    "identity and security",
    "fractional CTO",
    "MVP development",
  ],
  openGraph: {
    title: "Blitzscale — IT Consultancy",
    description:
      "A new IT consultancy for founders and product teams. Senior engineers only. Booking Q1 2027.",
    url: siteUrl,
    siteName: "Blitzscale",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blitzscale — IT Consultancy",
    description:
      "A new IT consultancy for founders and product teams. Senior engineers only. Booking Q1 2027.",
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
      className={`${archivo.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
