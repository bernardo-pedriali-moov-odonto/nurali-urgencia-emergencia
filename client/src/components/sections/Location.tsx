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
      className="border-t border-[#6B5A4E]/10 bg-[#F4F1EC] py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <FadeIn direction="right">
          <span className="editorial-label mb-4 block">LOCALIZAÇÃO E CONTATO</span>
          <h2 className="section-title mb-5 max-w-xl text-[#4A3E35]">
            Estamos aqui para orientar você.
          </h2>
          <div className="mb-9 h-px w-10 bg-[#C5A059]" />

          <div className="space-y-7">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C5A059]/45 text-[#B08C45]">
                <MapPin size={17} strokeWidth={1.5} />
              </div>
              <div className="pt-0.5">
                <h3 className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B08C45]">Endereço</h3>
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
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C5A059]/45 text-[#B08C45]">
                <Clock3 size={17} strokeWidth={1.5} />
              </div>
              <div className="pt-0.5">
                <h3 className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B08C45]">Horários</h3>
                <div className="text-sm leading-relaxed text-[#5E584F]">
                  {hoursAvailable ? (
                    <>
                      {siteConfig.hours.map(({ days, time }) => (
                        <p key={days}>{days}: {time}</p>
                      ))}
                      <p className="mt-1 font-medium text-[#B08C45]">{siteConfig.emergencyHours.fullText}</p>
                      <p className="mt-0.5 text-xs text-[#6E6157]">{siteConfig.specialSchedule.fullText}</p>
                    </>
                  ) : (
                    "Confirme os horários disponíveis diretamente com a equipe."
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C5A059]/45 text-[#B08C45]">
                <Phone size={17} strokeWidth={1.5} />
              </div>
              <div className="pt-0.5">
                <h3 className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B08C45]">WhatsApp</h3>
                <a href={whatsappUrl()} className="text-sm text-[#5E584F] hover:text-[#B08C45]">
                  {siteConfig.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          <a
            href={mapLinkAvailable ? siteConfig.address.mapsLink : whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 border border-[#6B5A4E]/35 px-6 py-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#4A3E35] transition hover:border-[#6B5A4E] hover:bg-[#6B5A4E] hover:text-white"
          >
            <MapPin size={14} />
            {mapLinkAvailable ? "Ver no Google Maps" : "Pedir endereço pelo WhatsApp"}
            <span aria-hidden="true">→</span>
          </a>
        </FadeIn>

        <FadeIn delay={0.15} direction="left">
          <div className="border border-[#E6DDD3] bg-white p-2 shadow-[0_20px_60px_rgba(107,90,78,0.1)]">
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
                  <MapPin className="mx-auto mb-4 text-[#C5A059]" size={28} strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-lg text-[#4A3E35]">Localização em atualização</h3>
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
