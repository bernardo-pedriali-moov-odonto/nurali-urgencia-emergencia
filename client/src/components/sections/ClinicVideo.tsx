import { Camera, MapPin, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const photoAreas = [
  { title: "Recepção", icon: Sparkles },
  { title: "Consultórios", icon: Camera },
  { title: "Ambiente", icon: MapPin },
];

export function ClinicVideo() {
  return (
    <section data-nav-theme="light" className="overflow-hidden bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-12 grid items-end gap-8 lg:mb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <FadeIn>
            <span className="editorial-label mb-4 block">ESTRUTURA</span>
            <h2 className="section-title max-w-2xl text-[#22201D]">
              Um ambiente preparado{" "}
              <span className="display-serif font-light italic text-[#9E7F3E]">para acolher.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-sm pb-1 text-base leading-relaxed text-[#5E584F] lg:justify-self-end">
              Conheça os espaços da Nuráli. As fotos atualizadas da clínica serão apresentadas aqui.
            </p>
          </FadeIn>
        </div>

        <div className="grid gap-3 md:grid-cols-[1.05fr_1fr]">
          <FadeIn direction="right">
            <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden border border-[#E6E0D5] bg-[#F1EEE8] p-8 md:min-h-[600px] md:p-12">
              <img
                src="/brand/simbolo-estrela.jpg"
                alt=""
                aria-hidden="true"
                className="absolute right-6 top-6 h-20 w-20 rounded-full object-cover opacity-25 mix-blend-multiply"
              />
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#BFA05E]/25" />
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#BFA05E]/20" />
              <div className="relative">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E7F3E]">Nuráli</span>
                <h3 className="mt-3 max-w-sm text-3xl text-[#22201D] md:text-4xl">Um espaço pensado para o seu cuidado.</h3>
              </div>
              <div className="relative mt-12 border-t border-[#1C1A18]/15 pt-5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#5E584F]">Fotos da clínica</p>
                <p className="mt-2 text-sm text-[#5E584F]">Atualização aguardando as novas imagens.</p>
              </div>
            </div>
          </FadeIn>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
            {photoAreas.map(({ title, icon: Icon }, index) => (
              <FadeIn key={title} delay={index * 0.1} direction="left">
                <div className="flex min-h-[190px] items-end justify-between border border-[#E6E0D5] bg-[#F9F8F6] p-6 md:min-h-[194px] md:p-8">
                  <div>
                    <Icon className="mb-5 text-[#BFA05E]" size={21} strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="text-xl text-[#22201D]">{title}</h3>
                    <p className="mt-2 text-xs text-[#5E584F]">Novas fotos em breve</p>
                  </div>
                  <span className="display-serif text-3xl italic text-[#BFA05E]/70">0{index + 1}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
