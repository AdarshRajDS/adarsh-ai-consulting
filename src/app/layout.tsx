import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adarsh Raj | Practical AI Consulting & Enablement",
  description:
    "Turn AI ambition into production-ready systems. AI maturity assessment, data readiness, RAG systems, workflow automation, and explainable AI implementation for organizations.",
  keywords: [
    "AI consulting",
    "AI maturity assessment",
    "AI enablement",
    "RAG systems",
    "data readiness",
    "explainable AI",
    "AI adoption",
    "LLM implementation",
  ],
  authors: [{ name: "Adarsh Raj" }],
  openGraph: {
    title: "Adarsh Raj | Practical AI Consulting",
    description:
      "Turn AI ambition into production-ready systems. Assessment, enablement, and implementation.",
    type: "website",
    url: process.env.NEXT_PUBLIC_SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-[#0B1426] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
