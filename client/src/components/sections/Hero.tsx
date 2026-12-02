import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";
import { ArrowRight, CalendarDays, Check, Clock3, Phone } from "lucide-react";
import { SmartImage } from "./SmartImage";
import { BrandWatermark, DiamondSparkle, EyebrowSparkle, SparkleLightBackdrop } from "@/components/SparkleDecor";

export function Hero() {
  return (
    <section
      id="inicio"
      className="hero scroll-mt-[72px] lg:h-[calc(100vh-72px)] lg:min-h-[580px]"
    >
      <BrandWatermark position="top-left" tone="dark" size={260} />
      <SmartImage
        priority
        fit="contain"
        src="/images/hero-dor-de-dente.webp"
        alt="Mulher com dor de dente, com a mão apoiada no rosto"
        scene="Retrato de mulher com dor de dente, com fundo transparente e enquadramento à direita"
        className="hero__photo"
      />
      <div className="hero__veil" />
      <SparkleLightBackdrop variant="hero" tone="dark" />
      <div className="hero__content">
        <div className="hero__status">
          <span className="hero__status-dot" />
          <span>Atendimento de urgência e consultas rápidas</span>
          <DiamondSparkle size={9} color="#E2C687" />
          <span className="hero__status-highlight">{siteConfig.emergencyHours.heroBadge}</span>
        </div>

        <EyebrowSparkle tone="dark" className="eyebrow hero__overline">
          Cuidado preciso, sem demora
        </EyebrowSparkle>

        <h1>
          Dor de dente não espera.{" "}
          <em>Alívio rápido, seguro e com equipamentos de ponta.</em>
        </h1>

        <p className="hero__summary">
          Consultas rápidas para dor de dente aguda, dente quebrado ou prótese solta. Atendimento ágil, diagnóstico preciso e materiais de alta performance para resolver seu problema com segurança.
        </p>

        <div className="hero__actions">
          <a
            className="button button--gold button--large button--shimmer-auto"
            href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
            target="_blank"
            rel="noreferrer"
          >
            Quero Consulta Rápida no WhatsApp <ArrowRight size={17} />
          </a>
          <a
            className="button button--glass button--large"
            href={`tel:+${siteConfig.whatsappNumber}`}
          >
            <Phone size={16} /> Ligar Agora: {siteConfig.whatsappDisplay}
          </a>
        </div>

        <div className="hero__schedule-badges" aria-label="Horários especiais de atendimento">
          <span className="hero__schedule-pill hero__schedule-pill--gold">
            <Clock3 size={12} aria-hidden="true" />
            {siteConfig.emergencyHours.heroBadge}
          </span>
          <span className="hero__schedule-pill">
            <CalendarDays size={12} aria-hidden="true" />
            {siteConfig.specialSchedule.heroBadge}
          </span>
        </div>

        <div className="hero__trust">
          <span>
            <Check size={14} />
            Encaixe rápido
          </span>
          <span>
            <Check size={14} />
            Equipamentos de ponta
          </span>
          <span>
            <Check size={14} />
            <span className="lg:hidden">Atendimento humano (sem robôs)</span>
            <span className="hidden lg:inline">Atendimento humano direto</span>
          </span>
        </div>

        <div className="hero__note hidden lg:flex">
          Sem robôs. Você fala diretamente com a equipe.
        </div>

        <div className="mt-6 w-full max-w-[380px] md:max-w-[440px] lg:hidden">
          <div className="relative w-full aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2C687]/35 shadow-xl shadow-black/20 bg-[#5A4B40]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#E2C687]/60 to-transparent"
            />
            <SmartImage
              priority
              fit="cover"
              src="/images/hero-dor-de-dente.webp"
              alt="Mulher com dor de dente, com a mão apoiada no rosto"
              scene="Retrato editorial de mulher com dor de dente emoldurado no Hero mobile"
              className="h-full w-full object-cover object-[100%_22%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#4A3E35]/75 via-[#4A3E35]/25 to-transparent"
            />
            <div className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#4A3E35]/80 backdrop-blur-md border border-[#E2C687]/40 text-[11px] font-medium tracking-wide text-[#F9F8F6]">
              <DiamondSparkle size={10} color="#E2C687" />
              <span>Emergências até 23h</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__index">
        NURÁLI <DiamondSparkle size={8} color="#E2C687" /> ATENDIMENTO IMEDIATO
      </div>
    </section>
  );
}
