import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nil Tech IT - Innovative IT Solutions & Software Development",
  description:
    "Transform your business with innovative IT solutions. We deliver excellence in software development, mobile apps, e-governance, AI, blockchain, and cloud computing services.",
  keywords: [
    "IT solutions",
    "software development",
    "mobile app development",
    "e-governance",
    "web development",
    "AI",
    "blockchain",
    "cloud computing",
    "Bangladesh IT company",
  ],
  authors: [{ name: "Nil Tech IT" }],
  openGraph: {
    title: "Nil Tech IT - Innovative IT Solutions & Software Development",
    description:
      "Transform your business with innovative IT solutions. We deliver excellence in software development.",
    type: "website",
    locale: "en_US",
    siteName: "Nil Tech IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nil Tech IT - Innovative IT Solutions",
    description: "Transform your business with innovative IT solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
