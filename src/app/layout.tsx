import type { Metadata } from "next";
import { Inter, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Erasmus AI Society x Claude Hackathon",
  description:
    "Choose your track, set up your tools, and build something amazing. April 9, 2026 at Erasmus University Rotterdam.",
  openGraph: {
    title: "Erasmus AI Society x Claude Hackathon",
    description:
      "Choose your track, set up your tools, and build something amazing. April 9, 2026 at Erasmus University Rotterdam.",
    type: "website",
    locale: "en_US",
    siteName: "Erasmus AI Society x Claude Hackathon",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erasmus AI Society x Claude Hackathon",
    description:
      "Choose your track, set up your tools, and build something amazing. April 9, 2026 at Erasmus University Rotterdam.",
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
      className={`${inter.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} antialiased`}
      style={{ fontFamily: "var(--font-inter)" }}
    >
      <body>{children}</body>
    </html>
  );
}
