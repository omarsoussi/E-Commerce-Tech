import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NEXORA | Tunisian Tech Store",
  description: "Production-grade e-commerce platform for premium tech in Tunisia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full bg-[#0b0b0d] antialiased`}
    >
      <body className="min-h-full bg-[#0b0b0d] text-white">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
