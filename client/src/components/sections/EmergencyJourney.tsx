import "./ClinicAndTreatments.css";
import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDownRight, ArrowRight, ChevronLeft, ChevronRight, Clock3, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl, trackEvent } from "@/lib/site";
import { SmartImage } from "./SmartImage";
import { BrandWatermark, DiamondSparkle, EyebrowSparkle, ScrollReveal, SparkleLightBackdrop } from "@/components/SparkleDecor";
import {
  BrokenToothIcon,
  FallenCrownIcon,
  LooseProsthesisIcon,
  RootCanalIcon,
  SwellingInfectionIcon,
  ToothacheIcon,
} from "@/components/EmergencyIcons";

const cases = [
  { title: "Dor de dente aguda ou latejante", copy: "Diagnóstico rápido e alívio imediato da dor com segurança.", icon: ToothacheIcon },
  { title: "Dente quebrado ou lascado", copy: "Restauração rápida com materiais de alta resistência e acabamento natural.", icon: BrokenToothIcon },
  { title: "Prótese solta ou quebrada", copy: "Reparo e estabilização ágil para voltar a falar e mastigar com tranquilidade.", icon: LooseProsthesisIcon },
  { title: "Inchaço, abscesso ou infecção", copy: "Intervenção segura para controlar a inflamação e proteger sua saúde.", icon: SwellingInfectionIcon },
  { title: "Urgência de canal (Endodontia)", copy: "Alívio da dor profunda com equipamentos modernos e precisão.", icon: RootCanalIcon },
  { title: "Restauração ou coroa que caiu", copy: "Proteção imediata do dente exposto contra sensibilidade e fraturas.", icon: FallenCrownIcon },
];
const steps = [
  ["01", "Contato imediato, sem robôs", "Você chama no WhatsApp, explica o que está sentindo e já verificamos o horário mais próximo disponível."],
  ["02", "Diagnóstico rápido com tecnologia", "Avaliação direta com equipamentos de ponta para identificar a causa exata da dor sem perda de tempo."],
  ["03", "Alívio seguro e transparência", "Explicamos o tratamento e o valor antes de iniciar, com materiais certificados e foco total no seu conforto."],
];
const pillars = [
  ["Agilidade real", "Fluxo pensado para quem não pode passar dias esperando com dor."],
  ["Equipamentos de ponta", "Mais precisão no diagnóstico e procedimentos mais rápidos e confortáveis."],
  ["Materiais de alta performance", "Segurança biológica, vedação eficaz e durabilidade desde o atendimento emergencial."],
  ["Transparência total", "Clareza sobre o tratamento, tempo e investimento antes de começar."],
];
const faqs = [
  [
    "Quais são os horários de atendimento e urgências?",
    "Atendemos de Segunda a Sexta: 09:00 às 19:00 e Sábado: 09:00 às 15:00. Para Emergências: Atendimento até às 23:00. Especial de Fim de Ano: Atendimento também aos Domingos durante este final de ano. Chame no WhatsApp sem robôs para confirmar o próximo encaixe.",
  ],
  [
    "A consulta de emergência já resolve ou alivia a dor na hora?",
    "A consulta começa com uma avaliação para identificar a causa. A conduta e as possibilidades de alívio dependem do diagnóstico; explicamos tudo antes de qualquer procedimento.",
  ],
  [
    "Como funciona o valor da consulta rápida e do tratamento?",
    "Você recebe um diagnóstico e uma explicação transparente dos valores. Nenhum procedimento é iniciado sem sua aprovação prévia.",
  ],
  [
    "O atendimento dói? Como vocês garantem conforto e segurança?",
    "Cada caso é avaliado com cuidado. A equipe explica as etapas e as opções para reduzir desconforto, usando materiais e equipamentos adequados ao tratamento.",
  ],
  [
    "Vocês atendem dente quebrado e prótese solta no mesmo dia, inclusive à noite ou domingo?",
    "Sim, avaliamos encaixes para o mesmo dia conforme a agenda — incluindo emergências com atendimento até às 23:00 e atendimento especial aos Domingos durante este final de ano. Fale direto com a equipe no WhatsApp.",
  ],
];

export function EmergencyTriage() {
  return (
    <section
      className="section triage relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      id="emergencias"
    >
      <BrandWatermark position="top-right" tone="light" size={240} />
      <div className="section-wrap relative z-10">
        <ScrollReveal>
          <div className="section-heading section-heading--split lg:mb-6 xl:mb-8">
            <div>
              <EyebrowSparkle className="eyebrow">01 / Comece por aqui</EyebrowSparkle>
              <h2>Qual é a sua urgência <em>agora?</em></h2>
            </div>
            <p>Conte para nós o que aconteceu. A mensagem já vai pronta para agilizar seu encaixe.</p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <div className="triage-grid">
            {cases.map(({ title, copy, icon: Icon }, index) => {
              const message = `${siteConfig.whatsappMessages.symptomPrefix}${title.toLowerCase()}. Gostaria de verificar o próximo encaixe disponível.`;
              return (
                <a
                  className="triage-card nurali-glow-card group lg:p-5 xl:p-6"
                  key={title}
                  href={whatsappUrl(message)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("symptom_whatsapp_click", { symptom: title, origin_section: "emergencias" })}
                >
                  <span className="nurali-card-corner-sparkle" aria-hidden="true">
                    <DiamondSparkle size={10} color="#C5A059" animated={false} />
                  </span>
                  <div className="triage-card__top">
                    <span className="triage-card__number">0{index + 1}</span>
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <span className="triage-card__link">
                    Solicitar encaixe para este caso <ArrowRight size={15} />
                  </span>
                </a>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section
      className="section steps-section relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      id="como-funciona"
    >
      <SparkleLightBackdrop variant="sweep-right" tone="dark" />
      <BrandWatermark position="bottom-left" tone="dark" size={240} />
      <div className="section-wrap relative z-10">
        <ScrollReveal>
          <div className="section-heading lg:mb-6 xl:mb-8">
            <EyebrowSparkle tone="dark" className="eyebrow">02 / Sem complicação</EyebrowSparkle>
            <h2>O caminho até o <em>alívio</em></h2>
            <p>Direto ao ponto, com informação clara em cada etapa.</p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <div className="steps-grid">
            {steps.map(([number, title, copy]) => (
              <article className="step" key={number}>
                <span className="step__number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <ArrowDownRight className="step__arrow" size={22} />
              </article>
            ))}
          </div>
          <div className="steps-promise">
            <Clock3 size={18} />
            <span>Diagnóstico preciso, cadeira sem demora desnecessária e valores aprovados antes de começar.</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function WhyNurali() {
  return (
    <section
      className="section why-section relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      id="tecnologia"
    >
      <BrandWatermark position="top-right" tone="dark" size={250} />
      <div className="section-wrap why-layout relative z-10">
        <ScrollReveal>
          <div className="why-intro">
            <EyebrowSparkle tone="dark" className="eyebrow eyebrow--gold">03 / Segurança em primeiro lugar</EyebrowSparkle>
            <h2>Rapidez sem abrir mão de <em>cuidado.</em></h2>
            <p>Atendimento humano, tecnologia atual e escolhas explicadas com clareza — para você se sentir seguro mesmo quando tudo parece urgente.</p>
            <a
              href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
              className="text-link text-link--light"
              target="_blank"
              rel="noreferrer"
            >
              Fale com a equipe <ArrowRight size={16} />
            </a>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="pillar-list">
            {pillars.map(([title, copy], i) => (
              <article className="pillar" key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <ArrowDownRight size={18} />
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function ClinicProof() {
  const [selected, setSelected] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const totalImages = siteConfig.gallery.length;

  const showPrev = () => {
    setSelected((current) => (current === null ? null : (current - 1 + totalImages) % totalImages));
  };

  const showNext = () => {
    setSelected((current) => (current === null ? null : (current + 1) % totalImages));
  };

  useEffect(() => {
    if (selected === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelected((current) => (current === null ? null : (current - 1 + totalImages) % totalImages));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelected((current) => (current === null ? null : (current + 1) % totalImages));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected, totalImages]);

  return (
    <Dialog.Root open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
      <section
        id="estrutura"
        className="section clinic-section relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      >
        <div className="section-wrap relative z-10">
          <ScrollReveal>
            <div className="section-heading section-heading--split lg:mb-6 xl:mb-8">
              <div>
                <EyebrowSparkle className="eyebrow">04 / Um espaço preparado</EyebrowSparkle>
                <h2>Estrutura que ajuda a <em>resolver.</em></h2>
              </div>
              <p>Ambientes reais da Nuráli em Foz do Iguaçu, preparados com tecnologia atual e conforto para o seu atendimento.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="clinic-gallery-layout">
              <div className="gallery-grid">
                {siteConfig.gallery.map((image, index) => (
                  <Dialog.Trigger asChild key={image.src}>
                    <button
                      className={`gallery-item gallery-item--${image.orientation} gallery-item--${index + 1}`}
                      type="button"
                      onClick={(event) => { lastTrigger.current = event.currentTarget; setSelected(index); }}
                      aria-label={`Ampliar imagem: ${image.title}`}
                    >
                      <SmartImage
                        src={image.src}
                        alt={image.title}
                        scene={image.scene}
                        objectPosition={image.objectPosition}
                        className="gallery-item__image"
                      />
                      <span className="gallery-item__caption">
                        <span>{image.title}</span>
                        <ArrowDownRight size={15} />
                      </span>
                    </button>
                  </Dialog.Trigger>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
        {selected !== null && (
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[90] bg-[rgba(90,75,64,0.84)]" />
            <Dialog.Content
              className="lightbox"
              aria-describedby={undefined}
              onClick={() => setSelected(null)}
              onCloseAutoFocus={(event) => { event.preventDefault(); lastTrigger.current?.focus(); }}
            >
              <Dialog.Title className="sr-only">Imagem ampliada: {siteConfig.gallery[selected].title}</Dialog.Title>
              <Dialog.Close className="lightbox__close" aria-label="Fechar imagem"><X /></Dialog.Close>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Imagem anterior"
                onClick={(event) => { event.stopPropagation(); showPrev(); }}
              >
                <ChevronLeft size={22} />
              </button>
              <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
                <SmartImage
                  key={siteConfig.gallery[selected].src}
                  priority
                  fit="contain"
                  src={siteConfig.gallery[selected].src}
                  alt={siteConfig.gallery[selected].title}
                  scene={siteConfig.gallery[selected].scene}
                  className="lightbox__image"
                />
                <span>{siteConfig.gallery[selected].title} · {selected + 1} de {totalImages}</span>
              </div>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label="Próxima imagem"
                onClick={(event) => { event.stopPropagation(); showNext(); }}
              >
                <ChevronRight size={22} />
              </button>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </section>
    </Dialog.Root>
  );
}

export function ClinicDoctors() {
  return (
    <section
      id="equipe"
      className="clinic-doctors-section relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      aria-labelledby="clinic-doctors-title"
    >
      <BrandWatermark position="bottom-right" tone="light" size={230} />
      <div className="clinic-doctors-wrap relative z-10">
        <ScrollReveal>
          <div className="clinic-doctors-heading lg:mb-6 xl:mb-8">
            <EyebrowSparkle centered className="eyebrow">Conheça nossa equipe</EyebrowSparkle>
            <h2 id="clinic-doctors-title">Cuidado conduzido por <em>especialistas.</em></h2>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <div className="clinic-doctors-grid lg:gap-5">
            {siteConfig.doctors.map((doctor) => (
              <article className="clinic-doctor-card nurali-glow-card group" key={doctor.id}>
                <span className="nurali-card-corner-sparkle" aria-hidden="true">
                  <DiamondSparkle size={11} color="#C5A059" animated={false} />
                </span>
                <SmartImage
                  src={doctor.photo}
                  alt={`Retrato de ${doctor.name}, da equipe Nuráli`}
                  scene={`Retrato profissional de ${doctor.name}`}
                  className="clinic-doctor-card__photo"
                />
                <div className="clinic-doctor-card__content lg:p-5 xl:p-6">
                  <div className="clinic-doctor-card__identity">
                    <div>
                      <h3>{doctor.name}</h3>
                      <p className="clinic-doctor-card__cro">{doctor.cro}{doctor.croIsPlaceholder && " · número provisório"}</p>
                    </div>
                    {doctor.role === "Responsável Técnico" && (
                      <span className="clinic-doctor-card__badge">{doctor.role}</span>
                    )}
                  </div>
                  {doctor.role !== "Responsável Técnico" && (
                    <p className="clinic-doctor-card__role">{doctor.role}</p>
                  )}
                  <p className="clinic-doctor-card__specialty">{doctor.specialty}</p>
                  <p className="clinic-doctor-card__bio">{doctor.shortBio}</p>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function ReviewsAndFaq() {
  return (
    <section
      className="section reviews-faq relative overflow-hidden scroll-mt-[72px] lg:min-h-[calc(100vh-72px)] lg:py-8 xl:py-10 flex flex-col justify-center"
      id="duvidas"
    >
      <BrandWatermark position="top-right" tone="light" size={230} />
      <div className="section-wrap relative z-10">
        <ScrollReveal>
          <div className="faq-block faq-block--standalone">
            <div className="faq-title">
              <EyebrowSparkle className="eyebrow">Respostas objetivas</EyebrowSparkle>
              <h2>Dúvidas de <em>emergência</em></h2>
              <p>Se precisa de orientação agora, fale diretamente com a equipe — atendemos emergências até às 23:00 e também aos Domingos neste fim de ano.</p>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <details className="faq-item" key={question} open={index === 0}>
                  <summary>
                    <span>{question}</span>
                    <span className="faq-item__plus">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
