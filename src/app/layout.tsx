import type { Metadata } from "next";
import { Playfair_Display, Mulish } from "next/font/google";
import "./globals.css";
import { CONTACTS } from "@/lib/data";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

const mulish = Mulish({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mulish",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${CONTACTS.name} — SMM-специалист. Ведение соцсетей и контент-маркетинг`,
  description:
    "Помогаю локальному бизнесу превращать Instagram и ВКонтакте в канал заявок. Ведение соцсетей, контент-маркетинг. Первые результаты — через 3–4 недели.",
  keywords: [
    "SMM специалист",
    "ведение соцсетей",
    "контент маркетинг",
    "продвижение Instagram",
    "SMM фрилансер",
    "маркетолог",
  ],
  authors: [{ name: CONTACTS.name }],
  openGraph: {
    title: `${CONTACTS.name} — SMM-специалист`,
    description: "Превращаю соцсети локального бизнеса в источник заявок",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${playfair.variable} ${mulish.variable}`}>
      <body>{children}</body>
    </html>
  );
}
