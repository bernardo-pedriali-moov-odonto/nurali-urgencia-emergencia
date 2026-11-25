import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface HeroEntranceProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left";
  className?: string;
}

/** Play on page load instead of waiting for the scroll observer. */
export function HeroEntrance({
  children,
  delay = 0,
  direction = "up",
  className,
}: HeroEntranceProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: direction === "up" ? 24 : 0, x: direction === "left" ? 32 : 0 }
      }
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.85,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
