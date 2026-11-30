import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BMTech Contractor Website Showcase",
  description: "Five fictional contractor demo websites, one Next.js build.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
