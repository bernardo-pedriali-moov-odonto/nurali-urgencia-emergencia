import { Activity, Heart, Monitor, Users } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappUrl } from "@/lib/site";

const highlights = [
  {
    icon: Monitor,
    title: "Tecnologia avançada",
    text: "Recursos que apoiam diagnósticos mais claros e decisões clínicas mais seguras.",
  },
  {
    icon: Activity,
    title: "Planejamento digital",
    text: "Planejamento individual, com etapas explicadas antes de iniciar o tratamento.",
  },
  {
    icon: Users,
    title: "Equipe especializada",
    text: "Acompanhamento atento da avaliação às etapas do cuidado.",
  },
  {
    icon: Heart,
    title: "Atendimento exclusivo",
    text: "Orientação objetiva e atenção às necessidades de cada paciente.",
  },
];

export function Experience() {
  return (
    <section id="experience" data-nav-theme="light" className="relative z-10 bg-white py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-24">
          <FadeIn>
            <div className="max-w-md">
              <span className="editorial-label mb-5 block">POR QUE A NURÁLI?</span>
              <h2 className="section-title mb-7 text-[#3f3730]">
                Uma experiência pensada{" "}
                <span className="display-serif font-light italic">do início ao fim.</span>
              </h2>
              <div className="mb-8 h-px w-10 bg-[#EFDCB5]" />
              <p className="mb-8 text-sm leading-relaxed text-[#3f3730]/75 md:text-base">
                Atendimento direto, diagnóstico cuidadoso e materiais de procedência.
                A tecnologia ajuda a planejar com precisão; cada plano e número de
                sessões é definido conforme a avaliação clínica.
              </p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-[#EFDCB5] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3f3730] transition-colors hover:bg-[#3f3730] hover:text-white"
              >
                Agendar avaliação
              </a>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 border-t border-[#3f3730]/15 sm:grid-cols-2 sm:border-l">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;

              return (
                <FadeIn key={highlight.title} delay={index * 0.1} direction="up">
                  <article
                      className={`min-h-[190px] border-b border-[#3f3730]/15 p-6 sm:min-h-[205px] sm:p-8 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    }`}
                  >
                    <div className="mb-5 flex h-8 w-8 items-center justify-center border border-[#EFDCB5] bg-[#EFDCB5] text-[#3f3730]">
                      <Icon size={15} strokeWidth={1.5} />
                    </div>
                    <h3 className="mb-2 text-base font-medium text-[#3f3730]">{highlight.title}</h3>
                    <p className="max-w-xs text-xs leading-relaxed text-[#3f3730]/75">{highlight.text}</p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}