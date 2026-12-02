import { siteConfig } from "@/config/siteConfig";
import { trackEvent, whatsappUrl } from "@/lib/site";
import {
  ExtractionIcon,
  GeneralDentistryIcon,
  HofIcon,
  ImplantIcon,
  OrthodonticsIcon,
  RootCanalIcon,
  WhiteningIcon,
} from "@/components/TreatmentIcons";
import {
  BrandWatermark,
  DiamondSparkle,
  EyebrowSparkle,
  ScrollReveal,
  SparkleLightBackdrop,
} from "@/components/SparkleDecor";

const treatments = [
  {
    title: "Implantes Dentários",
    description: "Recupere dentes perdidos com segurança, estabilidade e naturalidade.",
    icon: ImplantIcon,
  },
  {
    title: "HOF",
    description: "Harmonização Orofacial para realçar sua beleza natural com procedimentos modernos.",
    icon: HofIcon,
  },
  {
    title: "Ortodontia",
    description: "Alinhe seu sorriso com aparelhos modernos e eficientes.",
    icon: OrthodonticsIcon,
  },
  {
    title: "Clareamento Dental",
    description: "Dentes mais brancos e radiantes em poucas sessões.",
    icon: WhiteningIcon,
  },
  {
    title: "Tratamento de Canal",
    description: "Tecnologia avançada para tratar e salvar seus dentes com o máximo de conforto.",
    icon: RootCanalIcon,
  },
  {
    title: "Clínico Geral",
    description: "Prevenção, limpeza, restaurações e cuidados essenciais para manter sua saúde bucal em dia.",
    icon: GeneralDentistryIcon,
  },
  {
    title: "Extrações",
    description: "Procedimentos seguros, rápidos e cuidadosos, priorizando seu conforto.",
    icon: ExtractionIcon,
  },
];

export function NossosTratamentos() {
  return (
    <section
      className="treatments-section relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      id="tratamentos"
      aria-labelledby="treatments-title"
    >
      <SparkleLightBackdrop variant="sweep-left" tone="light" />
      <BrandWatermark position="top-left" tone="light" size={250} />
      <div className="treatments-wrap relative z-10">
        <ScrollReveal>
          <header className="treatments-heading lg:mb-5 xl:mb-7">
            <EyebrowSparkle centered className="treatments-eyebrow">
              NOSSOS TRATAMENTOS
            </EyebrowSparkle>
            <h2 id="treatments-title">Soluções Completas para o Seu Sorriso</h2>
            <p className="treatments-subtitle">
              Além do atendimento rápido de urgência, tecnologia e cuidado humanizado em cada procedimento.
            </p>
          </header>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="treatments-grid lg:gap-4 xl:gap-5">
            {treatments.map(({ title, description, icon: Icon }) => {
              const message = `${siteConfig.whatsappMessages.treatmentPrefix}${title}.`;
              return (
                <a
                  className="treatment-card nurali-glow-card group lg:p-4 xl:p-5"
                  key={title}
                  href={whatsappUrl(message)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent("treatment_whatsapp_click", {
                      treatment: title,
                      origin_section: "tratamentos",
                    })
                  }
                >
                  <span className="nurali-card-corner-sparkle" aria-hidden="true">
                    <DiamondSparkle size={11} color="#C5A059" animated={false} />
                  </span>
                  <span className="treatment-card__icon-box w-11 h-11 rounded-xl bg-[#F4F1EC] border border-[#C5A059]/20 flex items-center justify-center transition-all duration-300 group-hover:border-[#C5A059]/65 group-hover:shadow-[0_0_16px_rgba(197,160,89,0.22)]">
                    <Icon className="treatment-card__icon text-[#C5A059]" size={22} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </a>
              );
            })}
            <div className="treatments-conversion relative overflow-hidden lg:px-6 lg:py-4 xl:p-6">
              <div className="treatments-conversion__copy">
                <h3>Não sabe por onde começar?</h3>
                <p>Fale agora com nossa equipe e agende sua avaliação rápida.</p>
              </div>
              <a
                className="button--shimmer"
                href={whatsappUrl(siteConfig.whatsappMessages.default)}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("treatments_team_whatsapp_click", {
                    origin_section: "tratamentos",
                  })
                }
              >
                FALAR COM A EQUIPE <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
