import "./ClinicAndTreatments.css";
import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDownRight, ArrowRight, Check, Clock3, HeartPulse, Layers3, ScanLine, ShieldCheck, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl, trackEvent } from "@/lib/site";
import { SmartImage } from "./SmartImage";

const cases = [
  { title: "Dor de dente aguda ou latejante", copy: "Diagnóstico rápido e alívio imediato da dor com segurança.", icon: HeartPulse },
  { title: "Dente quebrado ou lascado", copy: "Restauração rápida com materiais de alta resistência e acabamento natural.", icon: Sparkles },
  { title: "Prótese solta ou quebrada", copy: "Reparo e estabilização ágil para voltar a falar e mastigar com tranquilidade.", icon: Layers3 },
  { title: "Inchaço, abscesso ou infecção", copy: "Intervenção segura para controlar a inflamação e proteger sua saúde.", icon: ShieldCheck },
  { title: "Urgência de canal (Endodontia)", copy: "Alívio da dor profunda com equipamentos modernos e precisão.", icon: ScanLine },
  { title: "Restauração ou coroa que caiu", copy: "Proteção imediata do dente exposto contra sensibilidade e fraturas.", icon: Check },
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
  ["Consigo atendimento de urgência ainda hoje?", "Chame nossa equipe pelo WhatsApp. Vamos verificar os horários disponíveis e orientar você diretamente, sem robôs. A disponibilidade é confirmada pela equipe."],
  ["A consulta de emergência já resolve ou alivia a dor na hora?", "A consulta começa com uma avaliação para identificar a causa. A conduta e as possibilidades de alívio dependem do diagnóstico; explicamos tudo antes de qualquer procedimento."],
  ["Como funciona o valor da consulta rápida e do tratamento?", "Você recebe um diagnóstico e uma explicação transparente dos valores. Nenhum procedimento é iniciado sem sua aprovação prévia."],
  ["O atendimento dói? Como vocês garantem conforto e segurança?", "Cada caso é avaliado com cuidado. A equipe explica as etapas e as opções para reduzir desconforto, usando materiais e equipamentos adequados ao tratamento."],
  ["Vocês atendem dente quebrado e prótese solta no mesmo dia?", "Entre em contato para verificarmos o encaixe mais próximo e entendermos seu caso. A possibilidade de atendimento no mesmo dia depende da agenda e da avaliação."],
];

export function EmergencyTriage() {
  return (
    <section className="section triage" id="emergencias">
      <div className="section-wrap">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">01 / Comece por aqui</p><h2>Qual é a sua urgência <em>agora?</em></h2></div>
          <p>Conte para nós o que aconteceu. A mensagem já vai pronta para agilizar seu encaixe.</p>
        </div>
        <div className="triage-grid">
          {cases.map(({ title, copy, icon: Icon }, index) => {
            const message = `${siteConfig.whatsappMessages.symptomPrefix}${title.toLowerCase()}. Gostaria de verificar o próximo encaixe disponível.`;
            return <a className="triage-card" key={title} href={whatsappUrl(message)} target="_blank" rel="noreferrer" onClick={() => trackEvent("symptom_whatsapp_click", { symptom: title, origin_section: "emergencias" })}>
              <div className="triage-card__top"><span className="triage-card__number">0{index + 1}</span><Icon size={20} strokeWidth={1.5} /></div>
              <h3>{title}</h3><p>{copy}</p>
              <span className="triage-card__link">Solicitar encaixe para este caso <ArrowRight size={15} /></span>
            </a>;
          })}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return <section className="section steps-section" id="como-funciona">
    <div className="section-wrap">
      <div className="section-heading"><p className="eyebrow">02 / Sem complicação</p><h2>O caminho até o <em>alívio</em></h2><p>Direto ao ponto, com informação clara em cada etapa.</p></div>
      <div className="steps-grid">{steps.map(([number, title, copy]) => <article className="step" key={number}><span className="step__number">{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowDownRight className="step__arrow" size={22} /></article>)}</div>
      <div className="steps-promise"><Clock3 size={18} /><span>Diagnóstico preciso, cadeira sem demora desnecessária e valores aprovados antes de começar.</span></div>
    </div>
  </section>;
}

export function WhyNurali() {
  return <section className="section why-section" id="tecnologia">
    <div className="section-wrap why-layout">
      <div className="why-intro"><p className="eyebrow eyebrow--gold">03 / Segurança em primeiro lugar</p><h2>Rapidez sem abrir mão de <em>cuidado.</em></h2><p>Atendimento humano, tecnologia atual e escolhas explicadas com clareza — para você se sentir seguro mesmo quando tudo parece urgente.</p><a href={whatsappUrl(siteConfig.whatsappMessages.emergency)} className="text-link text-link--light" target="_blank" rel="noreferrer">Fale com a equipe <ArrowRight size={16} /></a></div>
      <div className="pillar-list">{pillars.map(([title, copy], i) => <article className="pillar" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowDownRight size={18} /></article>)}</div>
    </div>
  </section>;
}

export function ClinicProof() {
  const [selected, setSelected] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  return <Dialog.Root open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}><section className="section clinic-section">
    <div className="section-wrap">
      <div className="section-heading section-heading--split"><div><p className="eyebrow">04 / Um espaço preparado</p><h2>Estrutura que ajuda a <em>resolver.</em></h2></div><p>Equipamentos e materiais escolhidos para um diagnóstico preciso e um atendimento seguro.</p></div>
      <div className="clinic-gallery-layout">
        <div className="gallery-grid">
          {siteConfig.gallery.map((image, index) => <Dialog.Trigger asChild key={image.src}><button className={`gallery-item gallery-item--${index + 1}`} type="button" onClick={(event) => { lastTrigger.current = event.currentTarget; setSelected(index); }} aria-label={`Ampliar imagem: ${image.title}`}>
            <SmartImage src={image.src} alt={image.title} scene={image.scene} className="gallery-item__image" />
            <span className="gallery-item__caption">{image.title}<ArrowDownRight size={15} /></span>
          </button></Dialog.Trigger>)}
        </div>
      </div>
    </div>
    {selected !== null && <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/80" />
      <Dialog.Content className="lightbox" aria-describedby={undefined} onClick={() => setSelected(null)} onCloseAutoFocus={(event) => { event.preventDefault(); lastTrigger.current?.focus(); }}>
        <Dialog.Title className="sr-only">Imagem ampliada: {siteConfig.gallery[selected].title}</Dialog.Title>
        <Dialog.Close className="lightbox__close" aria-label="Fechar imagem"><X /></Dialog.Close>
        <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
          <SmartImage key={siteConfig.gallery[selected].src} priority src={siteConfig.gallery[selected].src} alt={siteConfig.gallery[selected].title} scene={siteConfig.gallery[selected].scene} className="lightbox__image" />
          <span>{siteConfig.gallery[selected].title} · {selected + 1} de {siteConfig.gallery.length}</span>
        </div>
      </Dialog.Content>
    </Dialog.Portal>}
  </section></Dialog.Root>;
}

export function ClinicDoctors() {
  return <section className="clinic-doctors-section" aria-labelledby="clinic-doctors-title">
    <div className="clinic-doctors-wrap">
      <div className="clinic-doctors-heading">
        <p className="eyebrow">Conheça nossa equipe</p>
        <h2 id="clinic-doctors-title">Cuidado conduzido por <em>especialistas.</em></h2>
      </div>
      <div className="clinic-doctors-grid">
        {siteConfig.doctors.map((doctor) => <article className="clinic-doctor-card" key={doctor.id}>
          <SmartImage
            src={doctor.photo}
            alt={`Retrato de ${doctor.name}, da equipe Nuráli`}
            scene={`Retrato profissional de ${doctor.name}`}
            className="clinic-doctor-card__photo"
          />
          <div className="clinic-doctor-card__content">
            <div className="clinic-doctor-card__identity">
              <div>
                <h3>{doctor.name}</h3>
                <p className="clinic-doctor-card__cro">{doctor.cro}{doctor.croIsPlaceholder && " · número provisório"}</p>
              </div>
              {doctor.role === "Responsável Técnico" && <span className="clinic-doctor-card__badge">{doctor.role}</span>}
            </div>
            {doctor.role !== "Responsável Técnico" && <p className="clinic-doctor-card__role">{doctor.role}</p>}
            <p className="clinic-doctor-card__specialty">{doctor.specialty}</p>
            <p className="clinic-doctor-card__bio">{doctor.shortBio}</p>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function ReviewsAndFaq() {
  return <section className="section reviews-faq" id="duvidas"><div className="section-wrap">
    <div className="review-note"><div><p className="eyebrow">Cuidado que se constrói com confiança</p><h2>Uma conversa direta. <em>Sem promessas vazias.</em></h2></div><p>Estamos reunindo avaliações autorizadas de pacientes. Esta área será atualizada quando houver depoimentos reais disponíveis.</p></div>
    <div className="review-placeholders">{siteConfig.testimonials.map((item, index) => <article className="review-placeholder" key={item.context}><span>0{index + 1}</span><p>{item.quote}</p><small>{item.context}</small></article>)}</div>
    <div className="faq-block"><div className="faq-title"><p className="eyebrow">Respostas objetivas</p><h2>Dúvidas de <em>emergência</em></h2><p>Se precisa de orientação agora, fale diretamente com a equipe.</p></div><div className="faq-list">{faqs.map(([question, answer], index) => <details className="faq-item" key={question} open={index === 0}><summary><span>{question}</span><span className="faq-item__plus">+</span></summary><p>{answer}</p></details>)}</div></div>
  </div></section>;
}
