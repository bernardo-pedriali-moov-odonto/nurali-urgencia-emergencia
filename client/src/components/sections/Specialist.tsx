import { Activity, HeartPulse } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

export function Specialist() {
  const carePaths = [
    {
      name: "Urgências odontológicas",
      credential: "Dor · dente quebrado · prótese solta",
      icon: Activity,
      description: "Conte à equipe o que aconteceu. Vamos verificar a disponibilidade e orientar o próximo passo para uma avaliação.",
    },
    {
      name: "Sorriso e estética orofacial",
      credential: "Facetas · clareamento · harmonização",
      icon: HeartPulse,
      description: "A avaliação considera seus objetivos e as características do seu caso para construir um plano individualizado.",
    },
  ];

  return <section id="specialist" data-nav-theme="light" className="border-y border-[#6B5A4E]/10 bg-[#F9F8F6] py-24 md:py-32"><div className="mx-auto max-w-7xl px-5 md:px-10"><div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]"><FadeIn><span className="editorial-label">ATENDIMENTO INDIVIDUAL</span><h2 className="section-title mt-5 max-w-lg">O cuidado certo começa com uma boa avaliação.</h2><p className="mt-6 max-w-md leading-relaxed text-[#5E584F]">A equipe entende sua necessidade, explica as possibilidades e organiza cada etapa com clareza. Sem promessas prontas: o plano depende da avaliação clínica.</p></FadeIn><div className="grid gap-4 sm:grid-cols-2">{carePaths.map(({ name, credential, icon: Icon, description }, i) => <FadeIn key={name} delay={i * .1}><article className="flex h-full flex-col border-t-2 border-[#C5A059] bg-white p-7 md:p-9"><Icon className="mb-7 text-[#B08C45]" size={24} strokeWidth={1.5} aria-hidden="true" /><span className="text-[10px] uppercase tracking-[.14em] text-[#B08C45]">{credential}</span><h3 className="mt-3 text-2xl">{name}</h3><p className="mt-5 text-sm leading-relaxed text-[#5E584F]">{description}</p></article></FadeIn>)}</div></div></div></section>;
}