import PortfolioSite from "@/components/PortfolioSite";
import { business, services } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Jeni — Arte no Olhar",
  description:
    "Design de sobrancelhas, design com henna e Cílios Look Francês com Jeniffer Souza em Rio Branco - AC.",
  telephone: `+${business.whatsappNumber}`,
  sameAs: [business.instagramUrl],
  ...(siteUrl
    ? {
        "@id": new URL("/#business", siteUrl).href,
        url: siteUrl.href,
        image: new URL(business.ownerPhoto.src, siteUrl).href,
      }
    : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rio Branco",
    addressRegion: "AC",
    addressCountry: "BR",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cílios e sobrancelhas",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      price: service.price,
      priceCurrency: "BRL",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
      },
    })),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioSite />
    </>
  );
}
