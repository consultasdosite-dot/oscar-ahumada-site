
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteChrome from "./components/SiteChrome";
import RadarDigital from "./components/RadarDigital";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.oscarahumada.com.br"),

  title: {
    default: "Oscar Ahumada | Numerólogo das Estrelas",
    template: "%s | Oscar Ahumada",
  },

  description:
    "Numerologia Latina com Oscar Ahumada, o Numerólogo das Estrelas. Mapa Numerológico Pessoal e Empresarial, Poder do Nome, Nome do Bebê, Nome Profissional e Numerologia da Casa.",

  icons: {
    icon: [
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },

  keywords: [
    "Oscar Ahumada",
    "numerologia",
    "numerólogo",
    "numerólogo das estrelas",
    "numerologia latina",
    "mapa numerológico",
    "mapa numerológico pessoal",
    "numerologia empresarial",
    "mapa numerológico empresarial",
    "poder do nome",
    "nome do bebê",
    "nome profissional",
    "numerologia da casa",
  ],

  authors: [
    {
      name: "Oscar Ahumada",
    },
  ],

  creator: "Oscar Ahumada",
  publisher: "Oscar Ahumada",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Oscar Ahumada - Numerólogo das Estrelas",
    title: "Oscar Ahumada | Numerólogo das Estrelas",
    description:
      "Descubra como a Numerologia Latina pode ajudar você a compreender talentos, desafios, ciclos, relacionamentos, negócios, nomes e momentos importantes da vida.",
    images: [
      {
        url: "/images/oscar-ahumada.png",
        width: 1200,
        height: 630,
        alt: "Oscar Ahumada - Numerólogo das Estrelas",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Oscar Ahumada | Numerólogo das Estrelas",
    description:
      "Numerologia Latina aplicada à vida pessoal, profissional e empresarial.",
    images: ["/images/oscar-ahumada.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#123d73]">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-6F9PZ326TS"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-6F9PZ326TS');
          `}
        </Script>

        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}
            (window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '3709231602463551');
            fbq('track', 'PageView');
          `}
        </Script>

        <RadarDigital />

        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
