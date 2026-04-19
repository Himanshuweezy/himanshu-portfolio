import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Himanshu Acharya — Business Analyst | Problem Solver | Builder",
  description:
    "Detail-oriented Business Analyst with 4+ years of experience transforming complex business problems into elegant software solutions. Expertise in ERP, HRIS, Fintech, and B2B/B2C across international markets. Based in Kathmandu, available globally.",
  keywords: [
    "Business Analyst",
    "Software Business Analyst",
    "ERP",
    "HRIS",
    "Fintech",
    "Process Optimization",
    "Requirements Gathering",
    "Nepal",
    "Remote",
    "International",
  ],
  openGraph: {
    title: "Himanshu Acharya — Business Analyst | Problem Solver | Builder",
    description:
      "Detail-oriented Business Analyst with 4+ years of experience transforming complex business problems into elegant software solutions. Based in Kathmandu, available globally.",
    type: "website",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
