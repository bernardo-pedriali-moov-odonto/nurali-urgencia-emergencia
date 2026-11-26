import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Clock3, MapPin, Navigation, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";
import { SmartImage } from "./SmartImage";
import "./LocationContact.css";

type LocationTab = "street" | "map";

export function UrgencyContact() {
  const [activeTab, setActiveTab] = useState<LocationTab>("street");
  const tabs: LocationTab[] = ["street", "map"];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = tabs.indexOf(activeTab);
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex + tabs.length - 1) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    setActiveTab(tabs[nextIndex]);
    document.getElementById(`location-tab-${tabs[nextIndex]}`)?.focus();
  };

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
          <div className="location-tabs" role="tablist" aria-label="Visualização da localização">
            <button id="location-tab-street" type="button" role="tab" aria-selected={activeTab === "street"} aria-controls="location-panel-street" tabIndex={activeTab === "street" ? 0 : -1} onClick={() => setActiveTab("street")} onKeyDown={onTabKeyDown}>Fachada (Street View)</button>
            <button id="location-tab-map" type="button" role="tab" aria-selected={activeTab === "map"} aria-controls="location-panel-map" tabIndex={activeTab === "map" ? 0 : -1} onClick={() => setActiveTab("map")} onKeyDown={onTabKeyDown}>Mapa do Google</button>
          </div>
          <div id="location-panel-street" className="location-panel" role="tabpanel" aria-labelledby="location-tab-street" tabIndex={0} hidden={activeTab !== "street"}>
              <div className="location-visual__frame">
                {siteConfig.address.streetViewEmbedUrl ? (
                  <iframe className="location-visual__embed" src={siteConfig.address.streetViewEmbedUrl} title="Google Street View da clínica Nuráli na Avenida José Maria de Brito, 1474" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                ) : (
                  <SmartImage
                    src={siteConfig.address.streetViewImage}
                    alt="Fachada da clínica Nuráli na Avenida José Maria de Brito, 1474"
                    scene="Fotografia da fachada da unidade Nuráli em Foz do Iguaçu."
                    className="location-visual__image"
                  />
                )}
                <span className="location-visual__badge">Google Street View <span aria-hidden="true">·</span> Av. José Maria de Brito, 1474</span>
                <a className="location-visual__external" href={siteConfig.address.streetViewLink} target="_blank" rel="noreferrer">Ver no Google Street View <ExternalLink size={14} aria-hidden="true" /></a>
              </div>
          </div>
          <div id="location-panel-map" className="location-panel" role="tabpanel" aria-labelledby="location-tab-map" tabIndex={0} hidden={activeTab !== "map"}>
            <iframe className="location-visual__embed" src={siteConfig.address.mapsEmbedUrl} title="Mapa de localização da Nuráli em Foz do Iguaçu" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}
