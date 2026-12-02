import { useEffect } from "react";
import { siteConfig } from "@/config/siteConfig";
import { isPlaceholder, trackEvent } from "@/lib/site";

export function SeoMetadata() {
  useEffect(() => {
    const title = `${siteConfig.brandName} | Urgência odontológica e consulta rápida`;
    const description =
      "Dor de dente, dente quebrado ou prótese solta? Atendimento odontológico de segunda a sexta (09:00 às 19:00), sábado (09:00 às 15:00), emergências até às 23:00 e atendimento especial aos domingos neste final de ano.";
    document.title = title;

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        const identity = selector.match(/\[(name|property)="([^"]+)"\]/);
        if (identity) element.setAttribute(identity[1], identity[2]);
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
      new URL("/brand/logo-principal.png", window.location.origin).href,
    );
    setMeta('meta[property="og:image:alt"]', "content", siteConfig.brandName);
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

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
      ...( !isPlaceholder(siteConfig.address.street) && {
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          ...(!isPlaceholder(siteConfig.address.zipCode) && { postalCode: siteConfig.address.zipCode }),
          addressCountry: "BR",
        },
      }),
      hasMap: siteConfig.address.mapsLink,
      openingHours: [
        "Mo-Fr 09:00-19:00",
        "Sa 09:00-15:00",
      ],
      openingHoursSpecification: [
        ...siteConfig.hours.map(({ days, time }) => {
          const [opens, closes] = time.split(" às ");
          return {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: days === "Sábado"
              ? ["Saturday"]
              : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens,
            closes,
          };
        }),
        {
          "@type": "OpeningHoursSpecification",
          description: siteConfig.emergencyHours.fullText,
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "23:00",
        },
      ],
      specialOpeningHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          description: siteConfig.specialSchedule.fullText,
          dayOfWeek: ["Sunday"],
          opens: "09:00",
          closes: "23:00",
        },
      ],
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
