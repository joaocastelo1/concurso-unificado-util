import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { totalQuestions } from "@/data";
import { ProgressProvider } from "@/lib/progress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://concurso-unificado-util.vercel.app";

const siteTitle =
  "Concurso TI PI | Atalhos, questões e fé para o concurso do Piauí";
const siteDescription = `Guia de atalhos com flashcards, banco com ${totalQuestions} questões únicas de Técnico em Informática, simulados e orações para o Concurso Unificado do Piauí (COPESE).`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Concurso TI PI",
  },
  description: siteDescription,
  applicationName: "Concurso TI PI",
  keywords: [
    "concurso TI Piauí",
    "COPESE",
    "Técnico em Informática",
    "atalhos de informática",
    "flashcards",
    "simulado",
    "concurso unificado Piauí",
  ],
  authors: [{ name: "João Castelo" }],
  creator: "João Castelo",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Concurso TI PI",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Concurso TI PI — atalhos, flashcards, questões e orações",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f1d3a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip">
        <ProgressProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-brand"
          >
            Pular para o conteúdo
          </a>
          <SiteHeader />
          <main id="conteudo" className="w-full flex-1">
            {children}
          </main>
          <SiteFooter />
        </ProgressProvider>
      </body>
    </html>
  );
}
