import { KeyboardEvent, PointerEvent, useRef, useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

import beforeOne from "@assets/Captura_de_Tela_2026-09-05_às_10.26.20_1788614785006.png";
import afterOne from "@assets/Captura_de_Tela_2026-09-05_às_10.29.23_1788614976380.png";
import beforeTwo from "@assets/Captura_de_Tela_2026-09-05_às_10.27.24_1788614868555.png";
import afterTwo from "@assets/Captura_de_Tela_2026-09-05_às_10.27.25_1788614983019.png";
import beforeThree from "@assets/Design_sem_nome_(7)_1792069313137.jpg";
import afterThree from "@assets/Design_sem_nome_(8)_1792069365334.jpg";

const cases = [
  { before: beforeOne, after: afterOne, label: "Clareamento" },
  { before: beforeTwo, after: afterTwo, label: "Lentes em resina" },
  { before: beforeThree, after: afterThree, label: "Protocolo" },
];

interface ComparisonProps {
  before: string;
  after: string;
  label: string;
}

function VerticalComparison({ before, after, label }: ComparisonProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    const bounds = frame.getBoundingClientRect();
    const nextPosition = ((event.clientY - bounds.top) / bounds.height) * 100;
    setPosition(Math.min(92, Math.max(8, nextPosition)));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromPointer(event);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging) updateFromPointer(event);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setPosition((current) => Math.max(8, current - 5));
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setPosition((current) => Math.min(92, current + 5));
    }
    if (event.key === "Home") {
      event.preventDefault();
      setPosition(8);
    }
    if (event.key === "End") {
      event.preventDefault();
      setPosition(92);
    }
  };

  return (
    <article>
      <div
        ref={frameRef}
        role="slider"
        tabIndex={0}
        aria-label={`${label}: comparar antes e depois`}
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% da imagem de antes visível`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onKeyDown={handleKeyDown}
        className={`relative aspect-[2/1] touch-none select-none overflow-hidden rounded-[22px] border border-[#EFDCB5]/20 bg-[#171411] outline-none ring-offset-4 ring-offset-[#211d19] transition focus-visible:ring-2 focus-visible:ring-[#EFDCB5] ${
          dragging ? "cursor-grabbing" : "cursor-row-resize"
        }`}
      >
        <img
          src={after}
          alt={`${label}, resultado depois do tratamento`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain"
          draggable={false}
        />

        <div
          className="absolute inset-x-0 top-0 overflow-hidden"
          style={{ height: `${position}%` }}
          aria-hidden="true"
        >
          <img
            src={before}
            alt=""
            loading="lazy"
            className="absolute inset-x-0 top-0 h-[calc(10000%/var(--comparison-position))] min-h-full w-full object-contain"
            style={
              {
                "--comparison-position": position,
                height: `${10000 / position}%`,
              } as React.CSSProperties
            }
            draggable={false}
          />
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-[#211d19]/75 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#EFEEEB] backdrop-blur-sm">
          Antes
        </span>
        <span className="absolute right-4 top-4 rounded-full border border-[#EFDCB5]/70 bg-[#211d19]/80 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#EFDCB5] backdrop-blur-sm">
          {label}
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-[#EFDCB5] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#3f3730]">
          Depois
        </span>

        <div
          className="pointer-events-none absolute inset-x-0 z-10 h-px bg-[#EFDCB5] shadow-[0_0_18px_rgba(239,220,181,0.65)]"
          style={{ top: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFDCB5] bg-[#EFDCB5] text-[#3f3730] shadow-[0_8px_24px_rgba(33,29,25,0.28)]">
            <ChevronsUpDown size={18} strokeWidth={1.5} />
          </span>
        </div>
      </div>
      <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-[#EFEEEB]/55">{label}</p>
    </article>
  );
}

export function BeforeAfter() {
  return (
    <section id="results" data-nav-theme="dark" className="bg-[#211d19] py-24 text-[#EFEEEB] md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <FadeIn className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#EFDCB5]">
            Transformações reais
          </span>
          <h2 className="display-serif mt-4 text-4xl font-normal leading-[1.05] text-[#EFEEEB] md:text-6xl">
            Arraste para ver
            <span className="block italic text-[#EFDCB5]">cada resultado.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#EFEEEB]/65 md:text-base">
            Mova a divisão para cima ou para baixo e compare cada transformação.
          </p>
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-3 md:gap-5">
          {cases.map((item, index) => (
            <FadeIn key={item.label} delay={index * 0.1}>
              <VerticalComparison {...item} />
            </FadeIn>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-[10px] leading-relaxed tracking-[0.08em] text-[#EFEEEB]/40">
          Imagens de casos reais autorizados. Os resultados variam de acordo com as características e necessidades de cada paciente.
        </p>
      </div>
    </section>
  );
}