import { Clock3, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";
import { isPlaceholder, whatsappUrl } from "@/lib/site";

export function Location() {
  const addressAvailable = !isPlaceholder(siteConfig.address.street);
  const mapEmbedAvailable = Boolean(siteConfig.address.mapsEmbedUrl);
  const mapLinkAvailable = !isPlaceholder(siteConfig.address.mapsLink);
  const hoursAvailable = siteConfig.hours.every(
    ({ time }) => !isPlaceholder(time),
  );

  return (
    <section
      data-nav-theme="light"
      className="border-t border-[#1C1A18]/10 bg-[#F1EEE8] py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <FadeIn direction="right">
          <span className="editorial-label mb-4 block">LOCALIZAÇÃO E CONTATO</span>
          <h2 className="section-title mb-5 max-w-xl text-[#22201D]">
            Estamos aqui para orientar você.
          </h2>
          <div className="mb-9 h-px w-10 bg-[#BFA05E]" />

          <div className="space-y-7">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#BFA05E]/45 text-[#9E7F3E]">
                <MapPin size={17} strokeWidth={1.5} />
              </div>
              <div className="pt-0.5">
                <h3 className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9E7F3E]">Endereço</h3>
                <p className="text-sm leading-relaxed text-[#5E584F]">
                  {addressAvailable
                    ? [
                        siteConfig.address.street,
                        !isPlaceholder(siteConfig.address.neighborhoodCity) && siteConfig.address.neighborhoodCity,
                        !isPlaceholder(siteConfig.address.zipCode) && siteConfig.address.zipCode,
                      ].filter(Boolean).join(", ")
                    : "Solicite o endereço completo à equipe pelo WhatsApp."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#BFA05E]/45 text-[#9E7F3E]">
                <Clock3 size={17} strokeWidth={1.5} />
              </div>
              <div className="pt-0.5">
                <h3 className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9E7F3E]">Horários</h3>
                <div className="text-sm leading-relaxed text-[#5E584F]">
                  {hoursAvailable
                    ? siteConfig.hours.map(({ days, time }) => (
                        <p key={days}>{days}: {time}</p>
                      ))
                    : "Confirme os horários disponíveis diretamente com a equipe."}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#BFA05E]/45 text-[#9E7F3E]">
                <Phone size={17} strokeWidth={1.5} />
              </div>
              <div className="pt-0.5">
                <h3 className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9E7F3E]">WhatsApp</h3>
                <a href={whatsappUrl()} className="text-sm text-[#5E584F] hover:text-[#9E7F3E]">
                  {siteConfig.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {!isPlaceholder(siteConfig.address.parkingInfo) && (
            <div className="mt-7 border-l border-[#BFA05E] pl-4 text-sm leading-relaxed text-[#5E584F]">
              {siteConfig.address.parkingInfo}
            </div>
          )}

          <a
            href={mapLinkAvailable ? siteConfig.address.mapsLink : whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 border border-[#1C1A18]/35 px-6 py-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1C1A18] transition hover:border-[#1C1A18] hover:bg-[#1C1A18] hover:text-white"
          >
            <MapPin size={14} />
            {mapLinkAvailable ? "Ver no Google Maps" : "Pedir endereço pelo WhatsApp"}
            <span aria-hidden="true">→</span>
          </a>
        </FadeIn>

        <FadeIn delay={0.15} direction="left">
          <div className="border border-[#E6E0D5] bg-white p-2 shadow-[0_20px_60px_rgba(63,55,48,0.09)]">
            <div className="relative flex aspect-[4/3] min-h-[320px] items-center justify-center overflow-hidden bg-[#F9F8F6] sm:aspect-[16/10]">
              {mapEmbedAvailable ? (
                <iframe
                  src={siteConfig.address.mapsEmbedUrl}
                  title={`Mapa de localização da ${siteConfig.brandName}`}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="max-w-sm px-8 text-center">
                  <MapPin className="mx-auto mb-4 text-[#BFA05E]" size={28} strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-lg text-[#22201D]">Localização em atualização</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E584F]">
                    A equipe informa o endereço completo e as orientações de acesso pelo WhatsApp.
                  </p>
                </div>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
