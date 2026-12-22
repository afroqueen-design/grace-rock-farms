import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import AssistantWidget from "../components/ai-assistant/AssistantWidget";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grace Rock Farms | Quality Seedlings. Better Harvests.",
  description:
    "Premium vegetable seedlings, fruit trees and certified seed potatoes propagated under controlled nursery conditions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <AssistantWidget />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  );
}
