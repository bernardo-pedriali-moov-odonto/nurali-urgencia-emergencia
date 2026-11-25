import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 rounded-full border border-[#BFA05E]/60 bg-[#1C1A18] p-3.5 text-[#D3B979] shadow-[0_12px_30px_rgba(63,55,48,0.28)] transition-all duration-300 group hover:scale-105 hover:bg-[#BFA05E] hover:text-[#1C1A18] md:bottom-7 md:right-7"
      aria-label="Contato via WhatsApp"
    >
      <SiWhatsapp className="w-6 h-6" aria-hidden="true" />
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-[#3f3730] text-xs font-medium px-3 py-2 rounded-full opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md">
        Fale com a Nuráli
      </span>
    </a>
  );
}
