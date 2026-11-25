import { Instagram, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer data-nav-theme="dark" className="bg-[#1C1A18] pb-8 pt-20 text-[#F9F8F6]">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_.7fr_.9fr]">
          <div>
            <a
              href="#hero"
              aria-label={`${siteConfig.brandName}, início`}
              className="inline-flex rounded bg-white p-1"
            >
              <img
                src="/brand/logo-principal.jpg"
                alt={siteConfig.brandName}
                className="h-20 w-48 object-contain"
                loading="lazy"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Odontologia e estética orofacial com avaliação individual,
              tecnologia e orientação clara em cada etapa.
            </p>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Instagram ${siteConfig.instagramHandle}`}
              className="mt-7 inline-flex text-[#D3B979] transition hover:text-white"
            >
              <Instagram size={19} />
            </a>
          </div>

          <div>
            <h3 className="mb-5 text-xs uppercase tracking-[.2em] text-[#D3B979]">Navegue</h3>
            <div className="space-y-3 text-sm text-white/65">
              <a className="block hover:text-white" href="#experience">A clínica</a>
              <a className="block hover:text-white" href="#treatments">Tratamentos</a>
              <a className="block hover:text-white" href="#specialist">Atendimento</a>
              <a className="block hover:text-white" href="#contact">Contato</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-xs uppercase tracking-[.2em] text-[#D3B979]">Fale com a Nuráli</h3>
            <p className="flex gap-3 text-sm leading-relaxed text-white/65">
              <MapPin className="shrink-0 text-[#D3B979]" size={18} />
              Endereço completo informado pela equipe.
            </p>
            <a href={whatsappUrl()} className="mt-5 flex gap-3 text-sm text-white/65 hover:text-white">
              <Phone className="shrink-0 text-[#D3B979]" size={18} />
              {siteConfig.whatsappDisplay}
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-6 text-xs text-white/45">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. Todos os direitos reservados.</p>
          {!siteConfig.legal.croClinic.startsWith("[PLACEHOLDER:") && (
            <p className="mt-2">{siteConfig.legal.croClinic}</p>
          )}
          {!siteConfig.legal.technicalDirector.startsWith("[PLACEHOLDER:") && (
            <p className="mt-1">{siteConfig.legal.technicalDirector}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
