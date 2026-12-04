import { Clock3, Instagram, Phone, Shield } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { SmartImage } from "./SmartImage";
import { EyebrowSparkle } from "@/components/SparkleDecor";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <a href="#inicio" className="footer-brand">
          <img
            src="/brand/logo-principal.png"
            alt={siteConfig.brandName}
            loading="lazy"
            decoding="async"
            onLoad={(event) => {
              event.currentTarget.nextElementSibling?.setAttribute("hidden", "true");
            }}
            onError={(event) => {
              const image = event.currentTarget;
              if (image.src.endsWith(".png")) image.src = "/brand/logo-principal.jpg";
              else {
                image.style.display = "none";
                image.nextElementSibling?.removeAttribute("hidden");
              }
            }}
          />
          <span hidden>Nuráli</span>
          <small>Odontologia e Estética Orofacial</small>
        </a>

        <div className="footer-message">
          <EyebrowSparkle tone="dark" className="eyebrow eyebrow--gold">
            Quando precisar, estamos por perto
          </EyebrowSparkle>
          <h2>Calma. A gente <em>cuida.</em></h2>
          <p className="footer-hours">
            <Clock3 size={13} aria-hidden="true" />
            <span>
              {siteConfig.hours.map(({ days, time }) => `${days}: ${time}`).join(" · ")} ·{" "}
              {siteConfig.emergencyHours.fullText} · {siteConfig.specialSchedule.fullText}
            </span>
          </p>
        </div>

        <div className="footer-contact">
          <a href={`tel:+${siteConfig.whatsappNumber}`}>
            <Phone size={15} />
            {siteConfig.whatsappDisplay}
          </a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
            <Instagram size={15} />
            {siteConfig.instagramHandle}
          </a>
        </div>
      </div>

      <div className="section-wrap footer-bottom">
        <div className="footer-legal">
          <Shield size={14} />
          <span>{siteConfig.legal.technicalDirector}</span>
        </div>
        <div className="footer-symbol">
          <SmartImage
            src="/brand/simbolo-estrela.jpg"
            alt=""
            scene="Símbolo estrela oficial da marca Nuráli"
            fit="contain"
          />
          <span>Atendimento humano, cuidado de verdade.</span>
        </div>
        <span className="footer-copyright">© {new Date().getFullYear()} Nuráli Odontologia</span>
      </div>
    </footer>
  );
}
