import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DiaryFy: Sistema de Agendamento Online para Profissionais",
  description:
    "DiaryFy: Gerencie agendamentos de forma inteligente. Sistema completo para barbeiros, médicos, nutricionistas e outros profissionais. Entre para a lista de espera!",
  keywords: [
    "sistema de agendamento",
    "agendamento online",
    "agenda profissional",
    "DiaryFy",
    "sistema para barbeiro",
    "agenda médica",
    "agendamento nutricionista",
    "gestão de horários",
    "sistema para salão",
    "agenda para consultório",
    "agendamento automático",
    "software de agendamento",
    "app de agenda",
    "sistema para clínicas",
    "gestão de clientes",
  ],
  authors: [{ name: "DiaryFy" }],
  creator: "DiaryFy",
  publisher: "DiaryFy",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://diaryfy.app",
    title: "DiaryFy: Sistema de Agendamento Online para Profissionais",
    description:
      "DiaryFy: Gerencie agendamentos de forma inteligente. Sistema completo para barbeiros, médicos, nutricionistas e outros profissionais. Entre para a lista de espera!",
    siteName: "DiaryFy",
    images: [
      {
        url: "https://diaryfy.app/og-image.webp",
        width: 1200,
        height: 628,
        alt: "DiaryFy - Sistema de Agendamento para Profissionais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DiaryFy: Sistema de Agendamento Online para Profissionais",
    description:
      "DiaryFy: Gerencie agendamentos de forma inteligente. Sistema completo para barbeiros, médicos, nutricionistas e outros profissionais. Entre para a lista de espera!",
    images: ["https://diaryfy.app/og-image.webp"],
    creator: "@diaryfy",
  },
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="white" lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
