import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";
import { useCreateLead } from "@/hooks/use-leads";
import "./LocationContact.css";

const problems = ["Dor de dente", "Dente quebrado", "Prótese solta", "Inchaço / Inflamação", "Outro"];
function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function UrgencyContact() {
  const createLead = useCreateLead();
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [treatment, setTreatment] = useState(problems[0]);
  const [when, setWhen] = useState<"today" | "days">("today");
  const [success, setSuccess] = useState(false);
  const digits = whatsapp.replace(/\D/g, "");
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createLead.mutate({
      name: name.trim(),
      whatsapp: digits,
      treatment,
      urgency: when === "today" ? "urgent" : "routine",
      origin_section: "urgency_form",
    }, { onSuccess: () => setSuccess(true) });
  };
  const confirmation = `Olá! Acabei de enviar uma solicitação de encaixe pelo site da Nuráli.\n\nNome: ${name.trim()}\nWhatsApp: ${formatPhone(whatsapp)}\nProblema: ${treatment}\nQuando preciso: ${when === "today" ? "O quanto antes / Hoje" : "Nos próximos dias"}\n\nPode confirmar o próximo horário disponível?`;
  return <section className="section contact-section" id="localizacao"><div className="section-wrap contact-layout">
    <div className="contact-form-panel" id="formulario">
      <p className="eyebrow eyebrow--gold">05 / Vamos cuidar disso</p>
      {success ? <div className="form-success" role="status">
        <span className="form-success__icon"><CheckCircle2 size={28} /></span>
        <p className="eyebrow eyebrow--gold">Solicitação registrada</p>
        <h2>Agora, confirme seu <em>encaixe.</em></h2>
        <p>Seus dados foram enviados à equipe. No WhatsApp, você já pode continuar a conversa com as informações preenchidas.</p>
        <div className="submitted-details"><span>{name}</span><span>{formatPhone(whatsapp)}</span><span>{treatment} · {when === "today" ? "Hoje / o quanto antes" : "Nos próximos dias"}</span></div>
        <a className="button button--gold button--large form-success__button" href={whatsappUrl(confirmation)} target="_blank" rel="noreferrer">Confirmar encaixe no WhatsApp agora <ArrowRight size={17} /></a>
      </div> : <><h2>Seu próximo passo, <em>sem demora.</em></h2><p className="contact-form-panel__intro">Deixe seus dados. A equipe recebe sua solicitação e você confirma o encaixe pelo WhatsApp.</p>
        <form className="urgency-form" onSubmit={onSubmit}>
          <label>Seu nome<input required minLength={2} maxLength={100} autoComplete="name" disabled={createLead.isPending} value={name} onChange={(event) => setName(event.target.value)} placeholder="Como podemos chamar você?" /></label>
          <label>WhatsApp<input required type="tel" inputMode="numeric" autoComplete="tel" disabled={createLead.isPending} value={whatsapp} onChange={(event) => setWhatsapp(formatPhone(event.target.value))} placeholder="(45) 99999-9999" aria-describedby="phone-help" minLength={14} /></label>
          <span id="phone-help" className="sr-only">Informe um número de WhatsApp com DDD.</span>
          <label>Qual é o problema?<select disabled={createLead.isPending} value={treatment} onChange={(event) => setTreatment(event.target.value)}>{problems.map((problem) => <option key={problem}>{problem}</option>)}</select></label>
          <fieldset><legend>Quando precisa de atendimento?</legend><div className="urgency-options">
            <label className={when === "today" ? "urgency-option is-selected" : "urgency-option"}><input type="radio" name="when" disabled={createLead.isPending} checked={when === "today"} onChange={() => setWhen("today")} /><span>O quanto antes / Hoje</span></label>
            <label className={when === "days" ? "urgency-option is-selected" : "urgency-option"}><input type="radio" name="when" disabled={createLead.isPending} checked={when === "days"} onChange={() => setWhen("days")} /><span>Nos próximos dias</span></label>
          </div></fieldset>
          <button className="button button--gold button--large form-submit" type="submit" disabled={createLead.isPending || digits.length < 10}>
            {createLead.isPending ? "Enviando sua solicitação…" : "Solicitar encaixe"} <ArrowRight size={17} />
          </button>
          {createLead.isError && <p className="form-error" role="alert">Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.</p>}
          <p className="form-privacy"><ShieldCheck size={14} /> Seus dados são usados apenas para responder à sua solicitação.</p>
        </form>
      </>}
    </div>
    <aside className="location-card">
      <div className="location-card__head"><p className="eyebrow">Nuráli Odontologia</p><h3>Estamos aqui para <em>receber você.</em></h3></div>
      <div className="location-card__detail"><span className="location-card__icon"><MapPin size={20} strokeWidth={1.5} /></span><div><strong>{siteConfig.address.unitName}</strong><p>{siteConfig.address.street}</p><p>{siteConfig.address.neighborhoodCity} – {siteConfig.address.zipCode}</p></div></div>
      <div className="location-card__detail"><span className="location-card__icon"><Phone size={19} strokeWidth={1.5} /></span><div><strong>WhatsApp</strong><a className="location-card__phone" href={whatsappUrl()} target="_blank" rel="noreferrer">{siteConfig.whatsappDisplay}</a></div></div>
      <div className="location-card__detail"><span className="location-card__icon"><Clock3 size={20} strokeWidth={1.5} /></span><div><strong>Atendimento</strong>{siteConfig.hours.map(({ days, time }) => <p key={days}>{days}: {time}</p>)}</div></div>
      <iframe className="map-frame" src={siteConfig.address.mapsEmbedUrl} title="Mapa de localização da Nuráli" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <a className="location-card__map-link" href={siteConfig.address.mapsLink} target="_blank" rel="noreferrer">Abrir no Google Maps <ArrowRight size={14} /></a>
    </aside>
  </div></section>;
}
