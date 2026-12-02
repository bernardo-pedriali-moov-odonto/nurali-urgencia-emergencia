import { CalendarDays, Clock3, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";
import {
  BrandWatermark,
  DiamondSparkle,
  EyebrowSparkle,
  ScrollReveal,
  SparkleLightBackdrop,
} from "@/components/SparkleDecor";
import "./LocationContact.css";

export function UrgencyContact() {
  return (
    <section
      className="section contact-section relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      id="localizacao"
      aria-labelledby="location-heading"
    >
      <SparkleLightBackdrop variant="sweep-left" tone="dark" />
      <BrandWatermark position="bottom-left" tone="dark" size={250} />
      <div className="contact-layout relative z-10">
        <ScrollReveal>
          <article className="location-card lg:p-5 xl:p-7">
            <div className="location-card__head">
              <EyebrowSparkle className="eyebrow">Atendimento em Foz do Iguaçu</EyebrowSparkle>
              <h2 id="location-heading">Estamos aqui para <em>receber você.</em></h2>
              <p className="location-card__intro">
                Cuidado odontológico urgente, com acolhimento e orientação clara desde o primeiro contato.
              </p>
            </div>

            <div className="location-card__detail">
              <span className="location-card__icon" aria-hidden="true">
                <MapPin size={19} strokeWidth={1.5} />
              </span>
              <div>
                <strong>Endereço</strong>
                <p>{siteConfig.address.unitName}</p>
                <p>{siteConfig.address.street}</p>
                <p>{siteConfig.address.neighborhoodCity} · {siteConfig.address.zipCode}</p>
              </div>
            </div>

            <div className="location-card__detail">
              <span className="location-card__icon" aria-hidden="true">
                <Phone size={18} strokeWidth={1.5} />
              </span>
              <div>
                <strong>WhatsApp e telefone</strong>
                <a className="location-card__phone" href={whatsappUrl()} target="_blank" rel="noreferrer">
                  WhatsApp {siteConfig.whatsappDisplay}
                </a>
                <a
                  className="location-card__phone"
                  href={`tel:+${siteConfig.whatsappNumber}`}
                  aria-label={`Ligar para ${siteConfig.whatsappDisplay}`}
                >
                  Ligar para {siteConfig.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="location-card__detail">
              <span className="location-card__icon" aria-hidden="true">
                <Clock3 size={19} strokeWidth={1.5} />
              </span>
              <div>
                <strong>Atendimento</strong>
                {siteConfig.hours.map(({ days, time }) => (
                  <p key={days}>{days}: {time}</p>
                ))}
                <div className="location-hours-highlights">
                  <span className="location-emergency-pill">
                    <DiamondSparkle size={9} color="#3F342C" animated={false} />
                    {siteConfig.emergencyHours.locationPill}
                  </span>
                  <p className="location-sunday-notice">
                    <CalendarDays size={12} aria-hidden="true" />
                    <span>{siteConfig.specialSchedule.locationNotice}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="location-card__actions">
              <a
                className="location-action location-action--primary button--shimmer"
                href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
                target="_blank"
                rel="noreferrer"
              >
                <Phone size={15} aria-hidden="true" /> Agendar pelo WhatsApp
              </a>
              <a
                className="location-action location-action--secondary"
                href={siteConfig.address.mapsLink}
                target="_blank"
                rel="noreferrer"
              >
                <Navigation size={15} aria-hidden="true" /> Abrir Rota no Google Maps
              </a>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="flex flex-col justify-center">
          <div className="location-visual">
            <div className="location-visual__head">
              <h3 className="location-visual__title">Localização e Street View da Unidade</h3>
              <a
                className="location-visual__streetview-link"
                href={siteConfig.address.streetViewLink}
                target="_blank"
                rel="noreferrer"
              >
                Ver fachada no Street View <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
            <div className="location-panel lg:h-[340px] xl:h-[400px]">
              <iframe
                className="location-visual__embed lg:h-[340px] xl:h-[400px]"
                src={siteConfig.address.mapsEmbedUrl}
                title="Mapa e localização da Nuráli em Foz do Iguaçu"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
