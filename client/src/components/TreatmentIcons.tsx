import type { SVGProps } from "react";

export type TreatmentIconProps = SVGProps<SVGSVGElement> & {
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

/** 1) Implantes Dentários: coroa dentária sobre pino/parafuso estilizado */
export function ImplantIcon({ size = 22, className, ...props }: TreatmentIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M7.5 3.5C5.9 3.5 5 4.8 5 6.4C5 8.5 6.3 10.3 7.8 11H16.2C17.7 10.3 19 8.5 19 6.4C19 4.8 18.1 3.5 16.5 3.5C15.2 3.5 13.7 4.3 12 4.3C10.3 4.3 8.8 3.5 7.5 3.5Z" />
      <path d="M9.5 11V13H14.5V11" />
      <path d="M9.8 13L10.6 20.4C10.7 21 11.3 21.5 12 21.5C12.7 21.5 13.3 21 13.4 20.4L14.2 13" />
      <path d="M9.2 15.2L14.8 14.5" />
      <path d="M9.5 17.6L14.5 16.9" />
      <path d="M10.1 19.8L13.9 19.2" />
    </svg>
  );
}

/** 2) HOF (Harmonização Orofacial): contorno facial harmônico e minimalista + brilhos */
export function HofIcon({ size = 22, className, ...props }: TreatmentIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M5.5 10.6C5.5 6.5 7.9 4 11 4C14.1 4 16.5 6.5 16.5 10.6C16.5 15.2 14.1 19.7 11 20.2C7.9 19.7 5.5 15.2 5.5 10.6Z" />
      <path d="M5.9 9.2C8.2 9.1 10.1 8 11.3 6.2C12.5 7.9 14.3 9 16.1 9.2" />
      <path d="M8.1 12.4C8.6 11.9 9.4 11.9 9.9 12.4" />
      <path d="M12.1 12.4C12.6 11.9 13.4 11.9 13.9 12.4" />
      <path d="M9.6 16C10.4 16.7 11.6 16.7 12.4 16" />
      <path d="M19.2 4V8M17.2 6H21.2" />
      <path d="M19.8 12.6V15M18.6 13.8H21" />
    </svg>
  );
}

/** 3) Ortodontia: dentes alinhados conectados por arco e braquetes minimalistas */
export function OrthodonticsIcon({ size = 22, className, ...props }: TreatmentIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <rect x="3" y="6.2" width="5.2" height="11.6" rx="2.1" />
      <rect x="9.4" y="5.2" width="5.2" height="13.6" rx="2.1" />
      <rect x="15.8" y="6.2" width="5.2" height="11.6" rx="2.1" />
      <path d="M2 12H22" />
      <rect x="4.85" y="10.75" width="1.5" height="2.5" rx="0.3" />
      <rect x="11.25" y="10.75" width="1.5" height="2.5" rx="0.3" />
      <rect x="17.65" y="10.75" width="1.5" height="2.5" rx="0.3" />
    </svg>
  );
}

/** 4) Clareamento Dental: contorno limpo de dente com dois brilhos de luminosidade */
export function WhiteningIcon({ size = 22, className, ...props }: TreatmentIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M7.6 5.2C5.6 5.2 4.3 6.8 4.3 9C4.3 12.1 5.8 14.8 6.5 18.6C6.8 20.1 8.1 20.6 9 19.6L10.3 17.5C10.9 16.5 12.1 16.5 12.7 17.5L14 19.6C14.9 20.6 16.2 20.1 16.5 18.6C17.2 14.8 18.7 12.1 18.7 9C18.7 6.8 17.4 5.2 15.4 5.2C14 5.2 12.9 6 11.5 6C10.1 6 9 5.2 7.6 5.2Z" />
      <path d="M19.5 3.2V6.8M17.7 5H21.3" />
      <path d="M20.2 13.5V15.9M19 14.7H21.4" />
    </svg>
  );
}

/** 5) Tratamento de Canal: dente exibindo delicadamente os canais radiculares internos */
export function RootCanalIcon({ size = 22, className, ...props }: TreatmentIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M7.8 3.6C5.6 3.6 4.4 5.3 4.4 7.7C4.4 11.1 6 14 6.8 18.4C7.1 20 8.6 20.5 9.5 19.4L10.9 17.2C11.4 16.4 12.6 16.4 13.1 17.2L14.5 19.4C15.4 20.5 16.9 20 17.2 18.4C18 14 19.6 11.1 19.6 7.7C19.6 5.3 18.4 3.6 16.2 3.6C14.6 3.6 13.4 4.4 12 4.4C10.6 4.4 9.4 3.6 7.8 3.6Z" />
      <path d="M12 7.2V11.2" />
      <path d="M12 11.2C10.4 12.1 9.5 14.2 8.7 17.6" />
      <path d="M12 11.2C13.6 12.1 14.5 14.2 15.3 17.6" />
      <circle cx="12" cy="7.2" r="0.9" />
    </svg>
  );
}

/** 6) Clínico Geral: dente combinado a uma pequena cruz clínica de prevenção e cuidado */
export function GeneralDentistryIcon({ size = 22, className, ...props }: TreatmentIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M7.2 4.5C5.2 4.5 4 6.1 4 8.4C4 11.6 5.4 14.4 6.2 18.4C6.5 20 7.9 20.4 8.8 19.4L10.1 17.3C10.6 16.5 11.7 16.5 12.2 17.3L13.5 19.4C14.3 20.4 15.7 20 16 18.4C16.5 16 17.2 14.2 17.8 12.2" />
      <path d="M15.4 4.5C13.9 4.5 12.7 5.3 11.3 5.3C9.9 5.3 8.7 4.5 7.2 4.5" />
      <path d="M18.2 4.2V9.8" />
      <path d="M15.4 7H21" />
    </svg>
  );
}

/** 7) Extrações: dente com seta ascendente limpa e delicada simbolizando remoção segura */
export function ExtractionIcon({ size = 22, className, ...props }: TreatmentIconProps) {
  return (
    <svg {...baseSvgProps(size, className)} {...props}>
      <path d="M12 7.5V2.5" />
      <path d="M9.6 4.9L12 2.5L14.4 4.9" />
      <path d="M8.3 9.2C6.4 9.2 5.3 10.6 5.3 12.6C5.3 15.2 6.7 17.3 7.4 20.3C7.7 21.5 8.9 21.8 9.7 20.9L10.9 19.2C11.4 18.5 12.6 18.5 13.1 19.2L14.3 20.9C15.1 21.8 16.3 21.5 16.6 20.3C17.3 17.3 18.7 15.2 18.7 12.6C18.7 10.6 17.6 9.2 15.7 9.2C14.3 9.2 13.2 9.9 12 9.9C10.8 9.9 9.7 9.2 8.3 9.2Z" />
    </svg>
  );
}
