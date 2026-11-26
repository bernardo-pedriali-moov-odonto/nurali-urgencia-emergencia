import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";

export function AboutMission() {
  return (
    <section data-nav-theme="light" className="relative z-10 py-20 md:py-24 frosted-glass">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          {/* Stats */}
          <div className="w-full lg:w-[40%] flex justify-center gap-3 md:gap-5">
            <div className="w-36 h-36 md:w-40 md:h-40 rounded-[28px] bg-[#6B5A4E] flex flex-col items-center justify-center text-center shadow-xl">
              <span className="text-4xl md:text-5xl font-medium tracking-[-0.06em] text-[#E2C687]">2011</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-white/75 mt-2">Desde<br/>o início</span>
            </div>
            <div className="w-36 h-36 md:w-40 md:h-40 rounded-[28px] bg-[#C5A059] flex flex-col items-center justify-center text-center shadow-xl">
              <img
                src="/brand/simbolo-estrela.jpg"
                alt=""
                aria-hidden="true"
                className="h-16 w-16 rounded-full object-cover md:h-20 md:w-20"
              />
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#4A3E35]/75 mt-2">Cuidado<br/>personalizado</span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-24 bg-[#4A3E35]/15 mx-12"></div>

          {/* Mission */}
          <div className="w-full lg:w-[60%] text-center lg:text-left">
            <span className="editorial-label mb-4 block">
              NOSSA MISSÃO
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-[#4A3E35] mb-6 tracking-[-0.05em]">
              Unimos bem-estar e precisão:
            </h2>
            <p className="text-[#4A3E35]/75 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
              Um atendimento acolhedor, conduzido por tecnologia digital e por uma equipe que entende que cada pessoa merece uma jornada única.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Equipe especializada", "Tecnologia digital", "Cuidado personalizado", "Bem-estar em cada etapa"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-[#4A3E35] font-medium text-sm">
                  <span className="text-[#B08C45]">+</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <>
      {/* Why Choose Us */}
       <section id="about" data-nav-theme="light" className="relative z-10 py-28 md:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <FadeIn>
                <span className="editorial-label mb-4 block">
                  POR QUE NOS ESCOLHER
                </span>
                <h2 className="section-title text-[#4A3E35] mb-12 max-w-xl">
                  Uma nova forma de viver a odontologia.
                </h2>
                
                <div className="space-y-0">
                  {[
                     { title: "Experiência personalizada", desc: "Cada encontro é pensado para entender você, seu tempo e seus objetivos." },
                     { title: "Tecnologia que acolhe", desc: "Recursos digitais para diagnósticos mais claros e decisões mais seguras." },
                     { title: "Precisão em cada detalhe", desc: "Planejamento cuidadoso para resultados naturais e previsíveis." },
                     { title: "Bem-estar como prioridade", desc: "Um ambiente tranquilo para tornar o cuidado mais leve." }
                  ].map((item, i) => (
                    <div key={i} className="py-6 border-t border-[#4A3E35]/15 first:border-t-0">
                      <div className="flex items-start gap-4">
                        <span className="text-[#B08C45] mt-1">+</span>
                        <div>
                          <h4 className="font-medium text-[#4A3E35] text-base mb-1">{item.title}</h4>
                          <p className="text-[#4A3E35]/75 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <div className="relative">
              <FadeIn direction="left">
                <div className="relative aspect-[3/4] rounded-[28px] overflow-hidden shadow-2xl">
                  <div className="flex h-full items-center justify-center bg-[#F1EEE8] p-10">
                    <img src="/brand/logo-principal.jpg" alt={siteConfig.brandName} className="w-full max-w-sm object-contain mix-blend-multiply" loading="lazy" />
                  </div>
                </div>
                {/* Floating Quote Card */}
                <div className="absolute -bottom-10 -left-10 bg-[#6B5A4E] text-white border-l-[3px] border-[#E2C687] p-8 shadow-xl max-w-xs hidden md:block">
                  <p className="display-serif italic text-2xl text-white">
                    "Transforme sua autoestima. Seu novo sorriso começa hoje."
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
      {/* Journey Section */}
        <section data-nav-theme="light" className="relative z-10 py-28 md:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <FadeIn direction="right">
                 <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden shadow-2xl">
                   <div className="flex h-full items-center justify-center bg-[#F1EEE8] p-10">
                     <img src="/brand/selo-circular.jpg" alt="" aria-hidden="true" className="h-48 w-48 rounded-full object-cover" loading="lazy" />
                   </div>
                </div>
              </FadeIn>
            </div>
            <div className="order-1 lg:order-2">
              <FadeIn>
                 <span className="editorial-label mb-4 block">
                  SUA JORNADA
                </span>
                 <h2 className="section-title text-[#4A3E35] mb-8 max-w-xl">
                  Sua Jornada para um Sorriso Saudável
                </h2>
                 <p className="text-[#4A3E35]/75 text-lg leading-relaxed mb-10">
                   Na {siteConfig.brandName}, cuidar do sorriso começa com escuta, tecnologia e atenção a cada etapa.
                </p>
                <div className="flex flex-wrap gap-3 mb-12">
                  {[
                     "Planejamento individualizado",
                     "Ambiente acolhedor",
                     "Tecnologia de precisão",
                     "Atendimento personalizado",
                     "Jornada humanizada"
                  ].map((tag) => (
                     <span key={tag} className="border border-[#4A3E35]/20 text-[#4A3E35]/75 rounded-full px-4 py-2 text-xs font-medium">
                       {tag.replace(/^[^ ]+ /, "")}
                    </span>
                  ))}
                </div>
                <Button
                  asChild
                    className="bg-[#C5A059] hover:bg-[#5A4B40] text-[#3F342C] hover:text-white rounded-full px-8 py-6 uppercase tracking-[0.16em] text-[11px] font-semibold transition-colors shadow-lg"
                >
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    Solicitar uma Avaliação →
                  </a>
                </Button>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
