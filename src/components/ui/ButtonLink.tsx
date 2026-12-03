"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "ouro" | "outline" | "text";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Fundo sobre o qual o botão aparece. Ajusta cores do contorno e do texto. */
  surface?: "light" | "dark";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

const base =
  "group inline-flex items-center justify-center gap-2.5 text-center sm:whitespace-nowrap text-[0.95rem] font-medium tracking-[0.01em]";

const variants: Record<Variant, Record<"light" | "dark", string>> = {
  // Brilho, subida e clique ficam no .botao-ouro (globals.css)
  ouro: {
    light: "botao-ouro min-h-12 rounded-full px-7",
    dark: "botao-ouro min-h-12 rounded-full px-7",
  },
  outline: {
    light:
      "min-h-12 rounded-full border border-navy-900/25 px-7 text-navy-900 transition-colors duration-300 hover:border-navy-900",
    dark: "min-h-12 rounded-full border border-white/30 px-7 text-white transition-colors duration-300 hover:border-ouro",
  },
  text: {
    light:
      "min-h-11 text-navy-900 underline decoration-ouro decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-2",
    dark: "min-h-11 text-white underline decoration-ouro decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-2",
  },
};

export function ButtonLink({
  href,
  children,
  variant = "ouro",
  surface = "light",
  external,
  className,
  ariaLabel,
}: Props) {
  const reduce = useReducedMotion();
  const motionProps =
    variant !== "outline" || reduce
      ? {}
      : { whileHover: { y: -2 }, whileTap: { scale: 0.98 }, transition: { type: "spring" as const, stiffness: 400, damping: 28 } };

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant][surface], className)}
      {...motionProps}
    >
      {children}
    </motion.a>
  );
}

/** Seta que avança levemente no hover do botão pai. */
export function ButtonArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
