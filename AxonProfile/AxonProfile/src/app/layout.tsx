import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AxonProfile — Your identity, redesigned",
  description: "Create a distinctive profile. Your links, your look, your space.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
