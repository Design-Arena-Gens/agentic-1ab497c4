import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NovaDent Studio | دندانپزشکی لبخند نو",
  description:
    "کلینیک دندانپزشکی NovaDent Studio با جدیدترین تکنولوژی‌های دیجیتال و تیم متخصص لبخندی درخشان را برای شما خلق می‌کند.",
  keywords: [
    "دندانپزشکی",
    "کلینیک دندانپزشکی",
    "طرح لبخند",
    "ایمپلنت",
    "ارتودنسی",
    "NovaDent Studio",
  ],
  metadataBase: new URL("https://agentic-1ab497c4.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${manrope.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
