import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jjsolucoeseletricas.com.br"),
  title: "JJ Soluções Elétricas | Elétrica, Ar-Condicionado e Refrigeração",
  description:
    "JJ Soluções Elétricas em Muniz Freire - ES. Serviços de elétrica, ar-condicionado, climatização e refrigeração com atendimento direto pelo WhatsApp.",
  keywords: [
    "JJ Soluções Elétricas",
    "eletricista em Muniz Freire",
    "ar-condicionado Muniz Freire",
    "climatização",
    "refrigeração",
  ],
  openGraph: {
    title: "JJ Soluções Elétricas",
    description: "Elétrica, ar-condicionado, climatização e refrigeração em Muniz Freire - ES.",
    images: ["/jj-logo.jpeg"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "JJ Soluções Elétricas",
    image: "/jj-logo.jpeg",
    telephone: "+5528999564523",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Muniz Freire",
      addressRegion: "ES",
      addressCountry: "BR",
    },
    sameAs: ["https://www.instagram.com/jjota.solucoes/"],
    priceRange: "$$",
  };

  return (
    <html lang="pt-BR" className="scroll-smooth" data-theme="dark">
      <body className={`${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
