import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Difficult Conversation Simulator",
  description: "Practice handling difficult conversations in a safe environment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}