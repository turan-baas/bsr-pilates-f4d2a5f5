import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PinriseBanner from '@/components/PinriseBanner';

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BSR Pilates | Mecidiyeköy, İstanbul",
  description:
    "İstanbul Mecidiyeköy'de profesyonel pilates stüdyosu. Kişiye özel reformer pilates, mat pilates ve grup dersleri ile sağlıklı bir yaşam için ilk adımı atın.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}        <PinriseBanner />
              
{/* Pinrise Sales Banner */}
<script src="https://portal.pinrise.io/api/portal/banner.js?id=f4d2a5f5-95e5-4a31-a7d9-5c5cff07b2c6" defer></script>
      </body>
    </html>
  );
}
