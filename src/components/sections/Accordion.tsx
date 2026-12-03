"use client";

import { motion } from "framer-motion";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";

type Item = { q: string; a: string };

/** Accordion acessível: botões com aria-expanded/aria-controls e regiões rotuladas. */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="border-t border-navy-900/12">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-btn-${i}`;
        const panelId = `${base}-panel-${i}`;
        return (
          <div key={item.q} className="border-b border-navy-900/12">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              >
                <span className="text-lg font-medium text-navy-900 transition-colors group-hover:text-navy-700 md:text-xl">
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "relative flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                    isOpen ? "border-ouro bg-ouro text-navy-900" : "border-navy-900/20 text-navy-900",
                  )}
                >
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span
                    className={cn(
                      "absolute h-3.5 w-px bg-current transition-transform duration-300",
                      isOpen && "rotate-90 opacity-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              initial={false}
              animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-ink-muted">{item.a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
