import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const PrimaryFont = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Prompt Interface",
  description: "Create powerful AI interactions with advanced control",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${PrimaryFont.className}`}>{children}</body>
    </html>
  );
}
