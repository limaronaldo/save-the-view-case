import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-sans",
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Save The View | Case de Sucesso MBRAS",
  description: "Uma Despedida Memorável que Gerou Mais de R$ 100 Milhões em Vendas",
  openGraph: {
    title: "Save The View | Case de Sucesso MBRAS",
    description: "Uma Despedida Memorável que Gerou Mais de R$ 100 Milhões em Vendas",
    url: "https://savetheview.mbras.com.br",
    siteName: "MBRAS - Save The View Case",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Save The View - Case de Sucesso MBRAS",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${playfair.variable} ${lato.variable} antialiased bg-navy-900 text-cream-100`}
      >
        {children}
      </body>
    </html>
  );
}
