import { Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";
import "./LocationContact.css";

export function UrgencyContact() {
  return (
    <section className="section contact-section" id="localizacao" aria-labelledby="location-heading">
      <div className="contact-layout">
        <article className="location-card">
          <div className="location-card__head">
            <p className="eyebrow eyebrow--gold">Atendimento em Foz do Iguaçu</p>
            <h2 id="location-heading">Estamos aqui para <em>receber você.</em></h2>
            <p className="location-card__intro">Cuidado odontológico urgente, com acolhimento e orientação clara desde o primeiro contato.</p>
          </div>

          <div className="location-card__detail">
            <span className="location-card__icon" aria-hidden="true"><MapPin size={20} strokeWidth={1.5} /></span>
            <div>
              <strong>Endereço</strong>
              <p>{siteConfig.address.unitName}</p>
              <p>{siteConfig.address.street}</p>
              <p>{siteConfig.address.neighborhoodCity} · {siteConfig.address.zipCode}</p>
            </div>
          </div>

          <div className="location-card__detail">
            <span className="location-card__icon" aria-hidden="true"><Phone size={19} strokeWidth={1.5} /></span>
            <div>
              <strong>WhatsApp e telefone</strong>
              <a className="location-card__phone" href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp {siteConfig.whatsappDisplay}</a>
              <a className="location-card__phone" href={`tel:+${siteConfig.whatsappNumber}`} aria-label={`Ligar para ${siteConfig.whatsappDisplay}`}>Ligar para {siteConfig.whatsappDisplay}</a>
            </div>
          </div>

          <div className="location-card__detail">
            <span className="location-card__icon" aria-hidden="true"><Clock3 size={20} strokeWidth={1.5} /></span>
            <div>
              <strong>Horários de atendimento</strong>
              {siteConfig.hours.map(({ days, time }) => <p key={days}>{days}: {time}</p>)}
            </div>
          </div>

          <div className="location-card__actions">
            <a className="location-action location-action--primary" href={whatsappUrl(siteConfig.whatsappMessages.emergency)} target="_blank" rel="noreferrer">
              <Phone size={16} aria-hidden="true" /> Agendar pelo WhatsApp
            </a>
            <a className="location-action location-action--secondary" href={siteConfig.address.mapsLink} target="_blank" rel="noreferrer">
              <Navigation size={16} aria-hidden="true" /> Abrir Rota no Google Maps
            </a>
          </div>
        </article>

        <div className="location-visual">
          <h3 className="location-visual__title">Localização da Unidade</h3>
          <div className="location-panel">
            <iframe className="location-visual__embed" src={siteConfig.address.mapsEmbedUrl} title="Mapa de localização da Nuráli em Foz do Iguaçu" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}
