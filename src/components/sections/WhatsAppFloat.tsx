"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppFloat() {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={site.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Clínica Argento pelo WhatsApp (abre em nova aba)"
      initial={{ opacity: 0, scale: reduce ? 1 : 0.8, y: reduce ? 0 : 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -3 }}
      whileTap={reduce ? undefined : { scale: 0.95 }}
      className="group fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-navy-900 text-white shadow-[0_18px_40px_-12px_rgba(11,31,58,0.55)] ring-1 ring-ouro/60 md:bottom-8 md:right-8 md:size-16"
    >
      <WhatsAppIcon className="size-6 text-ouro transition-colors group-hover:text-ouro-claro md:size-7" />
    </motion.a>
  );
}
