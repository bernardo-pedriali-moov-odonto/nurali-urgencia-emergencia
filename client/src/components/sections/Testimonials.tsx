import { Star } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import "./Testimonials.css";

export function Testimonials() {
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <div className="testimonials-wrap">
        <header className="testimonials-heading">
          <p className="testimonials-eyebrow">Depoimentos</p>
          <h2 id="testimonials-title">O Que Nossos Pacientes Dizem</h2>
          <p>Um atendimento que transforma vidas e devolve sorrisos.</p>
        </header>
        <div className="testimonials-grid">
          {siteConfig.testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.author}>
              <div>
                <div className="testimonial-rating" aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={16} fill="#C5A059" stroke="#C5A059" aria-hidden="true" />
                  ))}
                </div>
                <p className="testimonial-tag">{testimonial.tag}</p>
                <blockquote>“{testimonial.quote}”</blockquote>
              </div>
              <footer className="testimonial-author">
                <span className="testimonial-avatar" aria-hidden="true">{testimonial.initial}</span>
                <div>
                  <p className="testimonial-author__name">{testimonial.author}</p>
                  <p className="testimonial-author__role">{testimonial.role}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
