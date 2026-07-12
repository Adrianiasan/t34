import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const bodyFont = Geist({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

const displayFont = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Танк Третьякова — памятник Т-34 в Комрате",
  description:
    "Памятник-танк Т-34 в Комрате (Гагаузия): история установки, бой за освобождение города 22–23 августа 1944 года и подвиг гвардии младшего лейтенанта Николая Третьякова.",
  keywords: [
    "памятник Т-34",
    "Комрат",
    "Гагаузия",
    "танк Третьякова",
    "36-я гвардейская танковая бригада",
    "освобождение Комрата",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
