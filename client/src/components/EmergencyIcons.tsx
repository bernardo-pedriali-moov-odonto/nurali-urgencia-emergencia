import type { SVGProps } from "react";
export { RootCanalIcon } from "./TreatmentIcons";

export type EmergencyIconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

const baseSvgProps = (size: number, className?: string): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className,
  "aria-hidden": true,
});

/** 1) Dor de dente aguda ou latejante: dente com ondas/pulsos sutis de dor nas laterais */
export function ToothacheIcon({ size = 21, className, ...props }: EmergencyIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M8.5 5.2C6.8 5.2 5.8 6.6 5.8 8.6C5.8 11.4 7.1 13.8 7.8 17.6C8.1 19 9.3 19.4 10.1 18.5L11.2 16.7C11.6 16 12.4 16 12.8 16.7L13.9 18.5C14.7 19.4 15.9 19 16.2 17.6C16.9 13.8 18.2 11.4 18.2 8.6C18.2 6.6 17.2 5.2 15.5 5.2C14.2 5.2 13.2 5.9 12 5.9C10.8 5.9 9.8 5.2 8.5 5.2Z" />
      <path d="M3.2 7.5C2.5 8.5 2.5 10.1 3.2 11.1" />
      <path d="M20.8 7.5C21.5 8.5 21.5 10.1 20.8 11.1" />
      <path d="M12 2.2V3.6" />
      <path d="M9.4 2.8L10.1 4" />
      <path d="M14.6 2.8L13.9 4" />
    </svg>
  );
}

/** 2) Dente quebrado ou lascado: contorno de dente com linha de fratura/trinca nítida */
export function BrokenToothIcon({ size = 21, className, ...props }: EmergencyIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M8 3.8C5.9 3.8 4.7 5.5 4.7 7.8C4.7 11.1 6.2 13.9 7 18.2C7.3 19.8 8.7 20.3 9.6 19.2L10.9 17.1C11.4 16.3 12.6 16.3 13.1 17.1L14.4 19.2C15.3 20.3 16.7 19.8 17 18.2C17.8 13.9 19.3 11.1 19.3 7.8C19.3 6.2 18.6 4.8 17.3 4.2" />
      <path d="M8 3.8C9.4 3.8 10.5 4.5 11.8 4.5" />
      <path d="M11.8 4.5L13.6 7.4L11.7 9.6L13.8 12.2" />
      <path d="M16.1 4.1L17.4 6.2L19.1 5.9" />
    </svg>
  );
}

/** 3) Prótese solta ou quebrada: ponte/prótese dentária levemente desencaixada com seta de estabilização */
export function LooseProsthesisIcon({ size = 21, className, ...props }: EmergencyIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M3.5 12.2C3.5 9.8 4.9 8.5 6.8 8.5C7.8 8.5 8.6 8.9 9.2 9.4C9.8 8.7 10.8 8.3 12 8.3C13.2 8.3 14.2 8.7 14.8 9.4C15.4 8.9 16.2 8.5 17.2 8.5C19.1 8.5 20.5 9.8 20.5 12.2V14.2C20.5 15 19.9 15.6 19.1 15.6H4.9C4.1 15.6 3.5 15 3.5 14.2V12.2Z" />
      <path d="M9.2 9.4V15.4" />
      <path d="M14.8 9.4V15.4" />
      <path d="M3 18.8C6 17.7 9 17.4 12 17.4C15 17.4 18 17.7 21 18.8" />
      <path d="M12 3.2V6.3" />
      <path d="M10.2 4.8L12 6.5L13.8 4.8" />
    </svg>
  );
}

/** 4) Inchaço, abscesso ou infecção: dente com área inflamada/abscesso na raiz */
export function SwellingInfectionIcon({ size = 21, className, ...props }: EmergencyIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M7.6 4.2C5.6 4.2 4.5 5.8 4.5 8C4.5 11.1 5.9 13.7 6.6 17.8C6.9 19.3 8.2 19.7 9.1 18.7L10.3 16.8C10.8 16 11.9 16 12.4 16.8L13.1 18" />
      <path d="M7.6 4.2C9 4.2 10.1 4.9 11.4 4.9C12.7 4.9 13.8 4.2 15.2 4.2C17.2 4.2 18.3 5.8 18.3 8C18.3 9.4 17.9 10.6 17.4 11.8" />
      <circle cx="17.2" cy="16.5" r="3.4" />
      <path d="M17.2 15V16.8" />
      <circle cx="17.2" cy="18.3" r="0.35" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 6) Restauração ou coroa que caiu: coroa elevada/separada acima da base do dente */
export function FallenCrownIcon({ size = 21, className, ...props }: EmergencyIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      {/* Coroa solta acima */}
      <path d="M7.5 3.6C6.1 3.6 5.2 4.8 5.2 6.3C5.2 7.5 5.7 8.4 6.5 9H17.5C18.3 8.4 18.8 7.5 18.8 6.3C18.8 4.8 17.9 3.6 16.5 3.6C15.2 3.6 13.8 4.3 12 4.3C10.2 4.3 8.8 3.6 7.5 3.6Z" />
      {/* Espaço / encaixe */}
      <path d="M12 10.6V12.8" strokeDasharray="1.5 1.8" />
      {/* Base/raiz do dente abaixo */}
      <path d="M6.4 13.4H17.6C17.2 15.4 16.7 17.1 16.3 18.9C16 20.1 14.8 20.5 14 19.6L12.9 18C12.4 17.3 11.6 17.3 11.1 18L10 19.6C9.2 20.5 8 20.1 7.7 18.9C7.3 17.1 6.8 15.4 6.4 13.4Z" />
    </svg>
  );
}
