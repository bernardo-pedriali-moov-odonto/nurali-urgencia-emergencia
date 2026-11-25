import { useEffect } from "react";
import { siteConfig } from "@/config/siteConfig";
import { isPlaceholder, trackEvent } from "@/lib/site";

export function SeoMetadata() {
  useEffect(() => {
    const title = `${siteConfig.brandName} | Atendimento odontológico com tecnologia`;
    const description =
      "Odontologia e estética orofacial em São Paulo: avaliação individual, atendimento a urgências e orientação clara para cada etapa.";
    document.title = title;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:type"]', "content", "website");
    setMeta('meta[property="og:locale"]', "content", "pt_BR");
    setMeta('meta[property="og:site_name"]', "content", siteConfig.brandName);
    setMeta('meta[property="og:url"]', "content", window.location.origin);
    setMeta(
      'meta[property="og:image"]',
      "content",
      new URL("/brand/logo-principal.jpg", window.location.origin).href,
    );
    setMeta('meta[property="og:image:alt"]', "content", siteConfig.brandName);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    const place = siteConfig.address.neighborhoodCity
      .replace(/^\[PLACEHOLDER:\s*/, "")
      .replace(/\]$/, "")
      .split("—")
      .at(-1)
      ?.trim();
    const [addressLocality, addressRegion] =
      place?.split(",").map((part) => part.trim()) ?? [];

    const jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.dataset.siteMetadata = "nurali";
    jsonLd.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["Dentist", "MedicalClinic"],
      name: siteConfig.brandName,
      telephone: `+${siteConfig.whatsappNumber}`,
      url: window.location.origin,
      sameAs: [siteConfig.instagramUrl],
      medicalSpecialty: ["Dentistry", "CosmeticDentistry"],
      address: {
        "@type": "PostalAddress",
        ...(!isPlaceholder(siteConfig.address.street) && {
          streetAddress: siteConfig.address.street,
        }),
        ...(addressLocality && { addressLocality }),
        ...(addressRegion && { addressRegion }),
        ...(!isPlaceholder(siteConfig.address.zipCode) && {
          postalCode: siteConfig.address.zipCode,
        }),
        addressCountry: "BR",
      },
    });
    document.head
      .querySelector('script[data-site-metadata="nurali"]')
      ?.remove();
    document.head.appendChild(jsonLd);

    const trackWhatsAppClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>(
        'a[href^="https://wa.me/"]',
      );
      if (!link) return;
      const section = link.closest("section");
      trackEvent("whatsapp_click", {
        origin_section: section?.id || "page",
      });
    };
    document.addEventListener("click", trackWhatsAppClick);

    return () => {
      document.removeEventListener("click", trackWhatsAppClick);
      jsonLd.remove();
    };
  }, []);

  return null;
}
