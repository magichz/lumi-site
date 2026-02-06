import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumi — Illuminate Your Reputation",
  description: "Lumi is building the future of AI-powered reputation management. Our flagship product, ReviewShield AI, protects and enhances your brand's online presence.",
  keywords: ["reputation management", "AI", "ReviewShield", "brand protection", "online reviews"],
  openGraph: {
    title: "Lumi — Illuminate Your Reputation",
    description: "AI-powered reputation management for the modern brand.",
    url: "https://lumi.ai",
    siteName: "Lumi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumi — Illuminate Your Reputation",
    description: "AI-powered reputation management for the modern brand.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
