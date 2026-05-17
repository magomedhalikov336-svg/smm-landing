import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CONTACTS } from "@/lib/data";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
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
    <html lang="ru" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
