import {
  Activity,
  Baby,
  CircleDot,
  ClipboardCheck,
  HeartPulse,
  Layers,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  WandSparkles,
  Waves,
  Smile,
  Syringe,
  Scan,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappUrl } from "@/lib/site";

const treatments = [
  {
    title: "Avaliação odontológica",
    description: "Diagnóstico cuidadoso e plano de tratamento individualizado.",
    icon: ClipboardCheck,
  },
  {
    title: "Prevenção e profilaxia",
    description: "Limpeza profissional e cuidado contínuo com a saúde bucal.",
    icon: ShieldCheck,
  },
  {
    title: "Clareamento dental",
    description: "Opções para iluminar o sorriso com segurança e naturalidade.",
    icon: Sun,
  },
  {
    title: "Resinas e lentes de contato",
    description: "Soluções estéticas planejadas para valorizar seu sorriso.",
    icon: Sparkles,
  },
  {
    title: "Restaurações",
    description: "Recuperação da forma e da função dos dentes.",
    icon: CircleDot,
  },
  {
    title: "Harmonização orofacial",
    description: "Procedimentos personalizados para equilíbrio e harmonia facial.",
    icon: ScanFace,
  },
  {
    title: "Reabilitação oral",
    description: "Cuidado integrado para recuperar conforto, função e confiança.",
    icon: Activity,
  },
  {
    title: "Coroas e próteses",
    description: "Alternativas planejadas para restaurar dentes e sorrisos.",
    icon: Layers,
  },
  {
    title: "Implantes dentários",
    description: "Reposição dentária com planejamento individualizado.",
    icon: Syringe,
  },
  {
    title: "Endodontia",
    description: "Tratamento dos canais e cuidado para preservar os dentes.",
    icon: Stethoscope,
  },
  {
    title: "Periodontia",
    description: "Prevenção e tratamento dos tecidos de suporte dos dentes.",
    icon: HeartPulse,
  },
  {
    title: "Ortodontia",
    description: "Correção do posicionamento dos dentes e da mordida.",
    icon: Scan,
  },
  {
    title: "Alinhadores transparentes",
    description: "Alternativa discreta para alinhar o sorriso com planejamento.",
    icon: Waves,
  },
  {
    title: "Odontopediatria",
    description: "Atenção odontológica acolhedora para crianças.",
    icon: Baby,
  },
  {
    title: "Cirurgia oral e extrações",
    description: "Procedimentos cirúrgicos indicados após avaliação clínica.",
    icon: Smile,
  },
  {
    title: "Placas para bruxismo",
    description: "Dispositivos personalizados para proteção dos dentes.",
    icon: WandSparkles,
  },
];

export function Treatments() {
  return (
    <section
      id="treatments"
      data-nav-theme="light"
      className="relative z-10 bg-[#EFEEEB] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <FadeIn className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <span className="editorial-label mb-4 block">NOSSOS TRATAMENTOS</span>
          <h2 className="section-title mb-5 text-[#4A3E35]">
            Um cuidado inteiro, pensado para você.
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#4A3E35]/75 md:text-lg">
            Diferentes procedimentos e especialidades trabalhando juntos para
            acompanhar seu tratamento em um só lugar.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {treatments.map(({ title, description, icon: Icon }, index) => (
            <FadeIn key={title} delay={(index % 4) * 0.06} direction="up">
              <article className="group h-full min-h-[190px] border border-[#4A3E35]/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C5A059]/50 hover:shadow-[0_16px_36px_rgba(107,90,78,0.1)] md:p-7">
                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-[#B8874A]/30 bg-[#EFDCB5]/35 text-[#9a6e3e] transition-colors group-hover:bg-[#EFDCB5]">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-base font-medium text-[#4A3E35]">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-[#4A3E35]/75 md:text-sm">
                  {description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn direction="up" className="mt-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[26px] bg-[#6B5A4E] p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h3 className="mb-2 text-2xl font-medium text-white">
                Não sabe por onde começar?
              </h3>
              <p className="text-sm text-white/75">
                Agende uma avaliação e converse com nossa equipe.
              </p>
            </div>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-[#C5A059] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3F342C] transition-colors hover:bg-[#B08C45]"
            >
              Falar com a equipe →
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
