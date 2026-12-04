import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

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
      decoding="async"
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
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}s` } : undefined}
      className={`nurali-reveal ${visible ? "nurali-reveal--visible" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

interface SparkleLightBackdropProps {
  variant?: "hero" | "sweep-right" | "sweep-left";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Marca visual suave de fundo com estrelas/diamantes de 4 pontas (mesmo formato
 * minimalista dos brilhos do site) em tamanhos variados, bem distribuídos e em
 * opacidade baixa uniforme para preservar 100% da legibilidade do texto.
 */
export function SparkleLightBackdrop({
  variant = "sweep-right",
  tone = "dark",
  className = "",
}: SparkleLightBackdropProps) {
  const uid = useId().replace(/:/g, "");
  const radialHalo = `nurali-star-halo-${uid}`;

  const color = tone === "dark" ? "#E8D29B" : "#C5A059";
  const largeOpacity = tone === "dark" ? 0.14 : 0.12;
  const mediumOpacity = tone === "dark" ? 0.17 : 0.15;
  const smallOpacity = tone === "dark" ? 0.2 : 0.17;
  const haloOpacity = tone === "dark" ? 0.06 : 0.04;

  const stars = {
    hero: [
      { cx: 745, cy: 195, r: 34, opacity: largeOpacity, delay: 0 },
      { cx: 120, cy: 640, r: 24, opacity: largeOpacity, delay: 1.8 },
      { cx: 645, cy: 655, r: 14, opacity: mediumOpacity, delay: 3.1 },
      { cx: 295, cy: 115, r: 7.5, opacity: smallOpacity, delay: 1.1 },
      { cx: 835, cy: 445, r: 6.5, opacity: smallOpacity, delay: 2.5 },
    ],
    "sweep-right": [
      { cx: 1245, cy: 175, r: 32, opacity: largeOpacity, delay: 0.4 },
      { cx: 165, cy: 635, r: 20, opacity: mediumOpacity, delay: 2.2 },
      { cx: 690, cy: 120, r: 9.5, opacity: smallOpacity, delay: 1.3 },
      { cx: 1090, cy: 675, r: 7, opacity: smallOpacity, delay: 3.0 },
    ],
    "sweep-left": [
      { cx: 190, cy: 175, r: 30, opacity: largeOpacity, delay: 0.6 },
      { cx: 1265, cy: 625, r: 21, opacity: mediumOpacity, delay: 2.4 },
      { cx: 865, cy: 135, r: 9, opacity: smallOpacity, delay: 1.5 },
      { cx: 340, cy: 685, r: 6.5, opacity: smallOpacity, delay: 3.2 },
    ],
  }[variant];

  const renderDiamondPath = (cx: number, cy: number, r: number) =>
    `M ${cx} ${cy - r} C ${cx + r * 0.11} ${cy - r * 0.16}, ${cx + r * 0.16} ${cy - r * 0.11}, ${cx + r} ${cy} C ${cx + r * 0.16} ${cy + r * 0.11}, ${cx + r * 0.11} ${cy + r * 0.16}, ${cx} ${cy + r} C ${cx - r * 0.11} ${cy + r * 0.16}, ${cx - r * 0.16} ${cy + r * 0.11}, ${cx - r} ${cy} C ${cx - r * 0.16} ${cy - r * 0.11}, ${cx - r * 0.11} ${cy - r * 0.16}, ${cx} ${cy - r} Z`;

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
          <radialGradient id={radialHalo} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="55%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {stars.map((star, idx) => (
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
              r={star.r * 1.9}
              fill={`url(#${radialHalo})`}
              opacity={haloOpacity}
            />
            <path
              d={renderDiamondPath(star.cx, star.cy, star.r)}
              fill={color}
              opacity={star.opacity}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
