import { Activity, CheckCircle2, ShieldCheck, Smile, Sparkles, Stethoscope, Sun } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { trackEvent, whatsappUrl } from "@/lib/site";

const treatments = [
  {
    title: "Implantes Dentários",
    description: "Recupere dentes perdidos com segurança, estabilidade e naturalidade.",
    icon: ShieldCheck,
  },
  {
    title: "HOF",
    description: "Harmonização Orofacial para realçar sua beleza natural com procedimentos modernos.",
    icon: Sparkles,
  },
  {
    title: "Ortodontia",
    description: "Alinhe seu sorriso com aparelhos modernos e eficientes.",
    icon: Smile,
  },
  {
    title: "Clareamento Dental",
    description: "Dentes mais brancos e radiantes em poucas sessões.",
    icon: Sun,
  },
  {
    title: "Tratamento de Canal",
    description: "Tecnologia avançada para tratar e salvar seus dentes com o máximo de conforto.",
    icon: Activity,
  },
  {
    title: "Clínico Geral",
    description: "Prevenção, limpeza, restaurações e cuidados essenciais para manter sua saúde bucal em dia.",
    icon: Stethoscope,
  },
  {
    title: "Extrações",
    description: "Procedimentos seguros, rápidos e cuidadosos, priorizando seu conforto.",
    icon: CheckCircle2,
  },
];

export function NossosTratamentos() {
  return <section className="treatments-section" id="tratamentos" aria-labelledby="treatments-title">
    <div className="treatments-wrap">
      <header className="treatments-heading">
        <p className="treatments-eyebrow">NOSSOS TRATAMENTOS</p>
        <h2 id="treatments-title">Soluções Completas para o Seu Sorriso</h2>
        <p className="treatments-subtitle">Além do atendimento rápido de urgência, tecnologia e cuidado humanizado em cada procedimento.</p>
      </header>
      <div className="treatments-grid">
        {treatments.map(({ title, description, icon: Icon }) => {
          const message = `${siteConfig.whatsappMessages.treatmentPrefix}${title}.`;
          return <a
            className="treatment-card"
            key={title}
            href={whatsappUrl(message)}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("treatment_whatsapp_click", { treatment: title, origin_section: "tratamentos" })}
          >
            <Icon className="treatment-card__icon" size={25} strokeWidth={1.5} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </a>;
        })}
        <div className="treatments-conversion">
          <h3>Não sabe por onde começar?</h3>
          <p>Fale agora com nossa equipe e agende sua avaliação rápida.</p>
          <a
            href={whatsappUrl(siteConfig.whatsappMessages.default)}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("treatments_team_whatsapp_click", { origin_section: "tratamentos" })}
          >
            FALAR COM A EQUIPE <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  </section>;
}
