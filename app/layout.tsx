import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { business } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const headingFont = localFont({
  src: [
    {
      path: "../public/fonts/cormorant-garamond-latin.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-garamond-latin-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-heading",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const bodyFont = localFont({
  src: "../public/fonts/jost-latin.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const siteUrl = getSiteUrl();
const title = "Jeni — Arte no Olhar | Cílios e Sobrancelhas em Rio Branco - AC";
const description =
  "Realce sua beleza natural com Jeniffer Souza, em Rio Branco - AC. Design de sobrancelhas, henna e Cílios Look Francês. Conheça os resultados e agende pelo WhatsApp.";
const sharingImage = siteUrl
  ? {
      url: new URL(business.ownerPhoto.src, siteUrl).href,
      width: business.ownerPhoto.width,
      height: business.ownerPhoto.height,
      alt: business.ownerPhoto.alt,
    }
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: "/" } } : {}),
  title,
  description,
  applicationName: "Jeni — Arte no Olhar",
  authors: [{ name: business.ownerName }],
  category: "beauty",
  openGraph: {
    title,
    description,
    locale: "pt_BR",
    siteName: "Jeni — Arte no Olhar",
    type: "website",
    ...(siteUrl ? { url: siteUrl.href } : {}),
    ...(sharingImage ? { images: [sharingImage] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    ...(sharingImage ? { images: [sharingImage] } : {}),
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F8F5EF"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
