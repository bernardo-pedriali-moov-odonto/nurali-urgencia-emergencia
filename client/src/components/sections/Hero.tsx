import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";
import { ArrowRight, Check, Phone } from "lucide-react";
import { SmartImage } from "./SmartImage";

export function Hero() {
  return <section id="inicio" className="hero">
    <SmartImage priority src="/images/hero-dor-de-dente.jpg" alt="Retrato editorial de mulher adulta sentindo dor de dente" scene="Foto ampla (16:9 / 1920x1080px) de mulher com dor de dente posicionada levemente à direita, iluminação limpa" className="hero__photo" />
    <div className="hero__veil" />
    <div className="hero__content">
      <div className="hero__status"><span /> Atendimento de urgência e consultas rápidas</div>
      <p className="eyebrow hero__overline">Cuidado preciso, sem demora</p>
      <h1>Dor de dente não espera. <em>Alívio rápido, seguro e com equipamentos de ponta.</em></h1>
      <p className="hero__summary">Consultas rápidas para dor de dente aguda, dente quebrado ou prótese solta. Atendimento ágil, diagnóstico preciso e materiais de alta performance para resolver seu problema com segurança.</p>
      <div className="hero__actions">
        <a className="button button--gold button--large" href={whatsappUrl(siteConfig.whatsappMessages.emergency)} target="_blank" rel="noreferrer">Quero Consulta Rápida no WhatsApp <ArrowRight size={17} /></a>
        <a className="button button--glass button--large" href={`tel:+${siteConfig.whatsappNumber}`}><Phone size={16} /> Ligar Agora: {siteConfig.whatsappDisplay}</a>
      </div>
      <div className="hero__trust">{["Encaixe rápido", "Equipamentos de ponta", "Atendimento humano direto"].map((item) => <span key={item}><Check size={14} />{item}</span>)}</div>
      <div className="hero__note"><span />Sem robôs. Você fala diretamente com a equipe.</div>
    </div>
    <div className="hero__index">NURÁLI <span>·</span> ATENDIMENTO IMEDIATO</div>
  </section>;
}