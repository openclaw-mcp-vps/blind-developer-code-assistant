import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Code Assistant for Blind Developers",
  description: "Screen reader optimized IDE extension with audio code structure navigation and voice-guided debugging for visually impaired developers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="168c838c-7082-47d6-83d5-8fc5d46a749e"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
