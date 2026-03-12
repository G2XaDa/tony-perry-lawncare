import type { Metadata } from "next";
import { DM_Serif_Display, Outfit } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tony Perry | General Contractor & Property Services",
  description:
    "Tony Perry is a general contractor offering lawn care, roofing, decks, remodels, snow removal, and more. Top quality work at competitive rates. Call 502-262-3093.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSerif.variable} ${outfit.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
