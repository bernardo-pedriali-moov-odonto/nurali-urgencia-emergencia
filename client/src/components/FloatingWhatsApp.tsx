import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "@/lib/site";
import { siteConfig } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Urgência no WhatsApp"
    >
      <SiWhatsapp className="floating-whatsapp__icon" aria-hidden="true" />
      <span>Urgência no WhatsApp</span>
    </a>
  );
}
