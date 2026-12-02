import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface DiamondSparkleProps {
  size?: number;
  color?: string;
  className?: string;
  animated?: boolean;
  delay?: number;
  variant?: "four-point" | "eight-point";
}

export function DiamondSparkle({
  size = 14,
  color = "#C5A059",
  className = "",
  animated = true,
  delay = 0,
  variant = "four-point",
}: DiamondSparkleProps) {
  const style: CSSProperties | undefined = animated && delay > 0
    ? { animationDelay: `${delay}s` }
    : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={style}
      className={`inline-block shrink-0 ${animated ? "nurali-sparkle-twinkle" : ""} ${className}`.trim()}
    >
      {variant === "eight-point" ? (
        <>
          <path
            d="M12 1.5L13.75 9.25L22.5 12L13.75 14.75L12 22.5L10.25 14.75L1.5 12L10.25 9.25L12 1.5Z"
            fill={color}
          />
          <path
            d="M6.2 6.2L10.4 10.4M17.8 6.2L13.6 10.4M17.8 17.8L13.6 13.6M6.2 17.8L10.4 13.6"
            stroke={color}
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.72"
          />
        </>
      ) : (
        <path
          d="M12 1.5C12.85 7.45 16.55 11.15 22.5 12C16.55 12.85 12.85 16.55 12 22.5C11.15 16.55 7.45 12.85 1.5 12C7.45 11.15 11.15 7.45 12 1.5Z"
          fill={color}
        />
      )}
    </svg>
  );
}

interface StarDividerProps {
  tone?: "light" | "dark";
  className?: string;
  surface?: string;
}

export function StarDivider({
  tone = "light",
  className = "",
  surface,
}: StarDividerProps) {
  const starColor = tone === "dark" ? "#E2C687" : "#C5A059";
  const lineGradient =
    tone === "dark"
      ? "from-transparent via-[#E2C687]/45 to-transparent"
      : "from-transparent via-[#C5A059]/45 to-transparent";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex w-full items-center justify-center px-6 ${className}`.trim()}
      style={surface ? { backgroundColor: surface } : undefined}
    >
      <div className="flex w-full max-w-[1152px] items-center gap-3.5">
        <span className={`h-px flex-1 bg-gradient-to-r ${lineGradient}`} />
        <DiamondSparkle size={12} color={starColor} variant="eight-point" delay={0.4} />
        <span className={`h-px flex-1 bg-gradient-to-r ${lineGradient}`} />
      </div>
    </div>
  );
}

interface BrandWatermarkProps {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  tone?: "light" | "dark";
  size?: number;
  className?: string;
}

const watermarkPositionClasses: Record<
  NonNullable<BrandWatermarkProps["position"]>,
  string
> = {
  "top-right": "-top-12 -right-12 lg:-top-16 lg:-right-14",
  "top-left": "-top-12 -left-12 lg:-top-16 lg:-left-14",
  "bottom-right": "-bottom-14 -right-12 lg:-bottom-16 lg:-right-14",
  "bottom-left": "-bottom-14 -left-12 lg:-bottom-16 lg:-left-14",
};

export function BrandWatermark({
  position = "top-right",
  tone = "light",
  size = 240,
  className = "",
}: BrandWatermarkProps) {
  const toneClass =
    tone === "dark"
      ? "opacity-[0.05] invert mix-blend-screen"
      : "opacity-[0.055] mix-blend-multiply";

  return (
    <img
      src="/brand/simbolo-estrela.jpg"
      alt=""
      aria-hidden="true"
      loading="lazy"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        maskImage: "radial-gradient(circle, black 42%, transparent 72%)",
        WebkitMaskImage: "radial-gradient(circle, black 42%, transparent 72%)",
      }}
      className={`pointer-events-none select-none absolute z-0 object-contain ${watermarkPositionClasses[position]} ${toneClass} ${className}`.trim()}
    />
  );
}

interface EyebrowSparkleProps {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  centered?: boolean;
}

export function EyebrowSparkle({
  children,
  className = "",
  tone = "light",
  centered = false,
}: EyebrowSparkleProps) {
  const sparkleColor = tone === "dark" ? "#E2C687" : "#C5A059";

  return (
    <p
      className={`inline-flex items-center gap-2 ${centered ? "justify-center" : ""} ${className}`.trim()}
    >
      <DiamondSparkle size={9} color={sparkleColor} delay={0} />
      <span>{children}</span>
      <DiamondSparkle size={9} color={sparkleColor} delay={1.9} />
    </p>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SparkleLightBackdropProps {
  variant?: "hero" | "sweep-right" | "sweep-left";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Fundo arquitetônico suave: linha de luz curva acompanhada por estrelas/diamantes
 * sutis em baixa opacidade, preservando 100% da legibilidade do texto à frente.
 */
export function SparkleLightBackdrop({
  variant = "sweep-right",
  tone = "dark",
  className = "",
}: SparkleLightBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `nurali-beam-${uid}`;
  const gradSoft = `nurali-beam-soft-${uid}`;
  const glowFilter = `nurali-glow-${uid}`;

  const strokeColor = tone === "dark" ? "#E8D29B" : "#C5A059";
  const starColor = tone === "dark" ? "#F0DDA9" : "#C5A059";
  const coreOpacity = tone === "dark" ? 0.24 : 0.2;
  const haloOpacity = tone === "dark" ? 0.13 : 0.09;
  const companionOpacity = tone === "dark" ? 0.1 : 0.08;
  const starOpacity = tone === "dark" ? 0.42 : 0.34;

  const geometry = {
    hero: {
      mainPath: "M 270 -60 C 375 215, 515 475, 765 860",
      companionPath: "M 225 -60 C 350 230, 500 500, 720 860",
      stars: [
        { cx: 342, cy: 132, r: 9.5, delay: 0 },
        { cx: 534, cy: 486, r: 7.5, delay: 1.4 },
        { cx: 696, cy: 742, r: 11, delay: 2.6 },
      ],
    },
    "sweep-right": {
      mainPath: "M 130 -60 C 440 190, 860 510, 1340 860",
      companionPath: "M 90 -60 C 420 220, 840 535, 1290 860",
      stars: [
        { cx: 295, cy: 84, r: 8.5, delay: 0.3 },
        { cx: 742, cy: 422, r: 7, delay: 1.7 },
        { cx: 1175, cy: 738, r: 10, delay: 2.9 },
      ],
    },
    "sweep-left": {
      mainPath: "M 1310 -60 C 990 195, 575 510, 110 860",
      companionPath: "M 1355 -60 C 1020 225, 600 540, 155 860",
      stars: [
        { cx: 1142, cy: 86, r: 9, delay: 0.5 },
        { cx: 705, cy: 418, r: 7, delay: 1.9 },
        { cx: 270, cy: 736, r: 9.5, delay: 3.1 },
      ],
    },
  }[variant];

  const renderDiamondPath = (cx: number, cy: number, r: number) =>
    `M ${cx} ${cy - r} C ${cx + r * 0.14} ${cy - r * 0.16}, ${cx + r * 0.16} ${cy - r * 0.14}, ${cx + r} ${cy} C ${cx + r * 0.16} ${cy + r * 0.14}, ${cx + r * 0.14} ${cy + r * 0.16}, ${cx} ${cy + r} C ${cx - r * 0.14} ${cy + r * 0.16}, ${cx - r * 0.16} ${cy + r * 0.14}, ${cx - r} ${cy} C ${cx - r * 0.16} ${cy - r * 0.14}, ${cx - r * 0.14} ${cy - r * 0.16}, ${cx} ${cy - r} Z`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 z-0 overflow-hidden ${className}`.trim()}
    >
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={gradMain} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0" />
            <stop offset="18%" stopColor={strokeColor} stopOpacity="0.85" />
            <stop offset="52%" stopColor={strokeColor} stopOpacity="1" />
            <stop offset="84%" stopColor={strokeColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={gradSoft} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0" />
            <stop offset="30%" stopColor={strokeColor} stopOpacity="0.7" />
            <stop offset="70%" stopColor={strokeColor} stopOpacity="0.7" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
          </linearGradient>

          <filter id={glowFilter} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Halo suave da linha de luz */}
        <path
          d={geometry.mainPath}
          stroke={`url(#${gradSoft})`}
          strokeWidth="10"
          strokeLinecap="round"
          opacity={haloOpacity}
          filter={`url(#${glowFilter})`}
        />

        {/* Fio principal de luz */}
        <path
          d={geometry.mainPath}
          stroke={`url(#${gradMain})`}
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity={coreOpacity}
        />

        {/* Pulso de luz percorrendo o fio suavemente */}
        <path
          d={geometry.mainPath}
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity={tone === "dark" ? 0.34 : 0.26}
          filter={`url(#${glowFilter})`}
          className="nurali-light-trace"
        />

        {/* Linha acompanhante ultrafina para profundidade editorial */}
        <path
          d={geometry.companionPath}
          stroke={`url(#${gradSoft})`}
          strokeWidth="0.75"
          strokeDasharray="2 7"
          opacity={companionOpacity}
        />

        {/* Estrelas / diamantes delicados ancorados ao longo da linha de luz */}
        {geometry.stars.map((star, idx) => (
          <g
            key={idx}
            className="nurali-constellation-star"
            style={{
              transformOrigin: `${star.cx}px ${star.cy}px`,
              animationDelay: `${star.delay}s`,
            }}
          >
            <circle
              cx={star.cx}
              cy={star.cy}
              r={star.r * 1.45}
              fill={starColor}
              opacity={tone === "dark" ? 0.08 : 0.06}
              filter={`url(#${glowFilter})`}
            />
            <path
              d={renderDiamondPath(star.cx, star.cy, star.r)}
              fill={starColor}
              opacity={starOpacity}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
