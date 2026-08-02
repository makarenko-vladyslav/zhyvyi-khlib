import { SmoothScroll } from "@/components/smooth-scroll";

import type { Metadata } from "next";
import { LocaleProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Живий Хліб — Лабораторія Крафтового Хліба на Заквасці у Львові",
  description: "Технологічне виробництво хліба без промислових дріжджів. 36-годинна ферментація, 82% гідратації, жорнове борошно Т150 та випікання на кам'яному поді за температури 240°C.",
  keywords: ["живий хліб львів", "хліб на заквасці львів", "крафтова пекарня львів", "тартин львів", "бездріжджовий хліб львів"],
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: "Живий Хліб — 36-годинна Ферментація",
    description: "Науковий підхід до традиційного випікання. Спонтанні молочнокислі культури Saccharomyces exiguus.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <LocaleProvider>
          {children}
        </LocaleProvider>
      <SmoothScroll /></body>
    </html>
  );
}
