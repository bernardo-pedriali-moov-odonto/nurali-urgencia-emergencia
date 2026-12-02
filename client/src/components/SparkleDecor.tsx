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
