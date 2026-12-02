import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "@/lib/site";
import { siteConfig } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 350);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Urgência no WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`floating-whatsapp transition-all duration-300 ${
        visible
          ? "floating-whatsapp--visible opacity-100 translate-y-0 pointer-events-auto"
          : "floating-whatsapp--hidden opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <SiWhatsapp className="floating-whatsapp__icon" aria-hidden="true" />
      <span>Urgência no WhatsApp</span>
    </a>
  );
}
