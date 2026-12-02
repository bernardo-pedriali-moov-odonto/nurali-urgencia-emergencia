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
      </div>

      <div className="hero__index">
        NURÁLI <DiamondSparkle size={8} color="#E2C687" /> ATENDIMENTO IMEDIATO
      </div>
    </section>
  );
}
