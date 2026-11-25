import { Activity, ClipboardCheck, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const carePrinciples = [
  {
    icon: ClipboardCheck,
    title: "Plano explicado",
    text: "Você entende as etapas recomendadas e pode tirar dúvidas antes de decidir.",
  },
  {
    icon: Activity,
    title: "Tecnologia com propósito",
    text: "Equipamentos e protocolos apoiam o diagnóstico e o planejamento individual.",
  },
  {
    icon: ShieldCheck,
    title: "Decisões responsáveis",
    text: "Indicações e prazos são definidos a partir da avaliação de cada caso.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" data-nav-theme="dark" className="bg-[#1C1A18] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <FadeIn>
            <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D3B979]">
              NOSSO COMPROMISSO
            </span>
            <h2 className="section-title mb-6 text-white">
              Cuidado com clareza em cada etapa.
            </h2>
            <p className="text-base leading-relaxed text-white/70 md:text-lg">
              Cada orientação começa com uma avaliação e considera suas necessidades.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {carePrinciples.map(({ icon: Icon, title, text }, index) => (
            <FadeIn key={title} delay={index * 0.1} direction="up">
              <article className="h-full border border-white/15 bg-white/[0.04] p-8 md:p-10">
                <Icon className="mb-7 text-[#D3B979]" size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mb-4 text-xl text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{text}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
