import { ExternalLink, ShieldCheck, Star } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import {
  BrandWatermark,
  DiamondSparkle,
  EyebrowSparkle,
  ScrollReveal,
  SparkleLightBackdrop,
} from "@/components/SparkleDecor";
import "./Testimonials.css";

const PLACEHOLDER_TOKEN = "PLACEHOLDER_REVIEW_REAL";

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="testimonials-section relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      aria-labelledby="testimonials-title"
    >
      <SparkleLightBackdrop variant="sweep-right" tone="dark" />
      <BrandWatermark position="top-right" tone="dark" size={250} />
      <div className="testimonials-wrap relative z-10">
        <ScrollReveal>
          <header className="testimonials-heading lg:mb-6 xl:mb-8">
            <EyebrowSparkle tone="dark" centered className="testimonials-eyebrow">
              Depoimentos
            </EyebrowSparkle>
            <h2 id="testimonials-title">O Que Nossos Pacientes Dizem</h2>
            <p>Relatos reais de quem confiou seu sorriso e sua urgência à equipe Nuráli.</p>
          </header>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="testimonials-grid lg:gap-4 xl:gap-5">
            {siteConfig.testimonials.map((testimonial, index) => {
              const isPendingRealReview =
                testimonial.quote === PLACEHOLDER_TOKEN ||
                testimonial.author === PLACEHOLDER_TOKEN;
              const authorInitial = !isPendingRealReview
                ? testimonial.author.trim().charAt(0).toUpperCase()
                : "";

              return (
                <article
                  className="testimonial-card nurali-glow-card nurali-glow-card--dark group lg:p-5 xl:p-6"
                  key={testimonial.id}
                >
                  <span className="nurali-card-corner-sparkle" aria-hidden="true">
                    <DiamondSparkle size={11} color="#E2C687" animated={false} />
                  </span>

                  <div>
                    <div className="testimonial-card__header">
                      <div
                        className="testimonial-rating"
                        aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}
                      >
                        {Array.from({ length: testimonial.rating }, (_, starIdx) => (
                          <Star
                            key={starIdx}
                            size={15}
                            fill="#E2C687"
                            stroke="#E2C687"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <DiamondSparkle size={11} color="#E2C687" delay={index * 0.7} />
                    </div>

                    {isPendingRealReview ? (
                      <>
                        <p className="testimonial-tag">
                          AVALIAÇÃO VERIFICADA · SLOT 0{index + 1}
                        </p>
                        <p className="testimonial-placeholder-note">
                          Espaço reservado para inserção literal de avaliação real de paciente da Nuráli publicada no Google.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="testimonial-tag">{testimonial.verifiedSource}</p>
                        <blockquote>“{testimonial.quote}”</blockquote>
                      </>
                    )}
                  </div>

                  <footer className="testimonial-author">
                    <span className="testimonial-avatar" aria-hidden="true">
                      {isPendingRealReview ? (
                        <DiamondSparkle size={15} color="#E2C687" animated={false} />
                      ) : (
                        authorInitial
                      )}
                    </span>
                    <div>
                      <p className="testimonial-author__name">
                        {isPendingRealReview
                          ? "Paciente verificado no Google"
                          : testimonial.author}
                      </p>
                      <p className="testimonial-author__role">
                        {isPendingRealReview
                          ? testimonial.verifiedSource
                          : `${testimonial.verifiedSource}${testimonial.dateLabel && testimonial.dateLabel !== PLACEHOLDER_TOKEN ? ` · ${testimonial.dateLabel}` : ""}`}
                      </p>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.14}>
          <div className="testimonials-verified-footer">
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="testimonials-verified-badge"
            >
              <ShieldCheck size={14} className="text-[#E2C687]" aria-hidden="true" />
              <DiamondSparkle size={9} color="#E2C687" />
              <span>Avaliações reais verificadas no Google</span>
              <ExternalLink size={13} className="opacity-80" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
