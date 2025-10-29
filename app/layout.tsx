import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "creator outrank - Steal What Works. Grow Faster.",
  description: "Paste 3 YouTube channels. Get data-driven insights and AI-powered analysis. Steal what works and grow faster.",
  keywords: ["YouTube analytics", "competitor analysis", "content strategy", "creator tools", "video insights"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
