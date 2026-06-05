import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One-Person Business Validator — Validate Ideas Before Building",
  description: "Score your business idea on solo-founder viability using market research, competition analysis, and workload assessment. Built for solo entrepreneurs.",
  openGraph: {
    title: "One-Person Business Validator",
    description: "Validate one-person business ideas before building",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="93ee1eea-c620-46be-9f99-66c7160e7a6e"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
