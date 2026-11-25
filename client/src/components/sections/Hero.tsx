import { HeroEntrance } from "@/components/HeroEntrance";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";

export function Hero() {
  const whatsapp = whatsappUrl();
  const emergencyWhatsapp = whatsappUrl(siteConfig.whatsappMessages.emergency);

  return <section id="hero" data-nav-theme="dark" className="relative flex min-h-[88svh] items-center overflow-hidden bg-[#1C1A18] pb-16 pt-28 md:min-h-[92svh] md:pb-20">
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_18%,rgba(191,160,94,0.2),transparent_38%),linear-gradient(115deg,#1C1A18_0%,#25211d_70%,#30291f_100%)]" />
    <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-[1.15fr_.85fr]">
      <div>
        <HeroEntrance delay={.1}><p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#D3B979]">Odontologia e estética orofacial · São Paulo, SP</p></HeroEntrance>
        <HeroEntrance delay={.25}><h1 className="max-w-4xl text-[clamp(3.2rem,8vw,7rem)] font-light leading-[.94] tracking-[-.06em] text-[#F9F8F6]">Atendimento ágil,<br /><span className="display-serif italic text-[#D3B979]">cuidado seguro.</span></h1></HeroEntrance>
        <HeroEntrance delay={.45}><p className="mt-8 max-w-xl text-base leading-relaxed text-[#F9F8F6]/75 md:text-lg">Na {siteConfig.brandName}, você encontra avaliação individual, tecnologia atual e orientação clara — tanto para uma urgência quanto para cuidar do sorriso e da estética facial.</p></HeroEntrance>
        <HeroEntrance delay={.6} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#BFA05E] px-7 py-4 text-[10px] font-semibold uppercase tracking-[.16em] text-[#1C1A18] transition hover:bg-[#D3B979]">Agendar avaliação</a>
          <a href={emergencyWhatsapp} target="_blank" rel="noreferrer" className="rounded-full border border-white/25 px-7 py-4 text-[10px] font-semibold uppercase tracking-[.16em] text-white transition hover:border-[#BFA05E] hover:text-[#D3B979]">Preciso de atendimento</a>
        </HeroEntrance>
      </div>
      <HeroEntrance delay={.4} direction="left" className="hidden lg:block">
        <div className="relative mx-auto max-w-[390px] border border-[#BFA05E]/30 bg-white/[0.03] p-10">
          <p className="text-[10px] uppercase tracking-[.24em] text-[#D3B979]">Na sua primeira avaliação</p>
          <div className="my-8 h-px w-full bg-white/15" />
          <ol className="space-y-7">
            {["Escuta do que você precisa", "Avaliação e diagnóstico cuidadosos", "Plano claro para as próximas etapas"].map((item, index) => (
              <li key={item}>
                <HeroEntrance delay={.7 + index * .14} className="flex items-start gap-4">
                  <span className="display-serif text-2xl italic text-[#D3B979]">0{index + 1}</span>
                  <span className="pt-1 text-sm leading-relaxed text-[#F9F8F6]/80">{item}</span>
                </HeroEntrance>
              </li>
            ))}
          </ol>
          <div className="mt-8 h-px w-full bg-white/15" />
          <p className="mt-6 text-xs leading-relaxed text-[#F9F8F6]/55">O tratamento e o número de sessões são definidos após avaliação, de acordo com cada caso.</p>
        </div>
      </HeroEntrance>
    </div>
  </section>;
}