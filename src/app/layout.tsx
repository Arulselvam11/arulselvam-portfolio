
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AskArul from "@/components/ui/AskArul";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arul Selvam | Software Developer",
  description:
    "Arul Selvam's personal portfolio — software developer interested in building practical, user-focused web applications.",
  keywords: [
    "Arul Selvam",
    "Software Developer",
    "Web Developer",
    "Full Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: "Arul Selvam" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
  {children}
  <AskArul />
</body>
    </html>
  );
}
