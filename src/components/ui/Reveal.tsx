"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Deslocamento vertical inicial, em px. */
  y?: number;
  as?: "div" | "li" | "article";
};

/** Entrada suave ao rolar. Com prefers-reduced-motion, aparece sem deslocamento. */
export function Reveal({ delay = 0, y = 18, as = "div", children, ...rest }: Props) {
  const reduce = useReducedMotion();
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduce ? 0.2 : 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}
