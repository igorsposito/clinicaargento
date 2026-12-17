"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { Avaliacao } from "@/config/avaliacoes";
import { cn } from "@/lib/cn";
import { GoogleG, Stars } from "@/components/ui/GoogleIcons";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Carrossel de avaliações: rolagem nativa com scroll-snap (toque e trackpad),
 * arrastar com o mouse, setas e teclado (← →). Sem autoplay.
 */
export function AvaliacoesCarrossel({ items }: { items: Avaliacao[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });
  const [dragging, setDragging] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEdges();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  /** Largura de um passo: um card + o espaçamento. */
  const step = () => {
    const el = trackRef.current;
    const first = el?.querySelector<HTMLElement>("li");
    if (!el || !first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.offsetWidth + gap;
  };

  const go = (dir: 1 | -1) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trackRef.current?.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  };

  // Arrastar com o mouse (toque e trackpad já usam a rolagem nativa)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: 0 };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = trackRef.current;
    if (!d.active || !el) return;
    const dx = e.clientX - d.startX;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 4 && !dragging) {
      setDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved > 4) el.scrollLeft = d.startScroll - dx;
  };
  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = trackRef.current;
    if (!d.active || !el) return;
    d.active = false;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    if (dragging) {
      setDragging(false);
      // Encaixa no card mais próximo
      const s = step();
      if (s) el.scrollTo({ left: Math.round(el.scrollLeft / s) * s, behavior: "smooth" });
    }
  };
  // Evita que o fim de um arraste dispare cliques (ex.: "Ler mais")
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved > 4) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Avaliações de pacientes no Google"
      className="relative"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-ink-muted">
          <span className="hidden md:inline">Use as setas ou arraste para ver mais.</span>
          <span className="md:hidden">Deslize para ver mais.</span>
        </p>
        <div className="hidden gap-2 md:flex">
          <ArrowButton dir={-1} disabled={atStart} onClick={() => go(-1)} />
          <ArrowButton dir={1} disabled={atEnd} onClick={() => go(1)} />
        </div>
      </div>

      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label="Lista de avaliações. Use as setas esquerda e direita para navegar."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className={cn(
          "reviews-track -mx-5 flex items-start gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:gap-6 md:px-0",
          "scroll-px-5 md:scroll-px-0",
          dragging ? "cursor-grabbing select-none snap-none" : "snap-x snap-mandatory md:cursor-grab",
        )}
      >
        {items.map((a, i) => (
          <li key={a.nome} className="relative w-[66%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">
            {/* O papel "group" fica num div interno: no <li> ele quebraria a semântica da lista.
                O <li> é relative para conter os textos sr-only (absolute) dentro do carrossel;
                sem isso eles escapam do overflow e alargam a página inteira no celular. */}
            <div role="group" aria-roledescription="avaliação" aria-label={`${i + 1} de ${items.length}`} className="h-full">
              <ReviewCard avaliacao={a} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArrowButton({ dir, disabled, onClick }: { dir: 1 | -1; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 1 ? "Próximas avaliações" : "Avaliações anteriores"}
      className="flex size-11 items-center justify-center rounded-full border border-navy-900/25 text-navy-900 transition-[border-color,opacity,background-color] duration-300 hover:border-navy-900 hover:bg-white disabled:pointer-events-none disabled:opacity-35"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={cn("size-4", dir === -1 && "rotate-180")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

const LINES = 6;

function ReviewCard({ avaliacao }: { avaliacao: Avaliacao }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(true);
  const [size, setSize] = useState<{ collapsed: number; full: number } | null>(null);

  // Mede a altura de 6 linhas e a altura total do texto
  const measure = useCallback(() => {
    const p = textRef.current;
    if (!p) return;
    const lh = parseFloat(getComputedStyle(p).lineHeight);
    const full = p.scrollHeight;
    setSize({ collapsed: Math.min(full, Math.round(lh * LINES)), full });
  }, []);

  useIsoLayoutEffect(() => {
    measure();
    const p = textRef.current;
    if (!p || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    return () => ro.disconnect();
  }, [measure]);

  const overflows = size ? size.full > size.collapsed + 2 : false;
  const inicial = avaliacao.nome.trim().charAt(0).toUpperCase();

  return (
    <article className="flex h-full flex-col rounded-lg border border-[#DFE2E7] bg-white p-7 md:p-8">
      <Stars value={avaliacao.estrelas} starClassName="size-[1.05rem]" />

      <motion.div
        id={`${id}-texto`}
        className="relative mt-5 overflow-hidden"
        initial={false}
        animate={size ? { height: expanded ? size.full : size.collapsed } : undefined}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={() => {
          if (!expanded) setClamped(true);
        }}
        style={{ minHeight: `${1.65 * LINES}em` }}
      >
        <p
          ref={textRef}
          className={cn(
            "text-[0.98rem] leading-[1.65] text-navy-900",
            clamped && !expanded && "line-clamp-6",
          )}
        >
          {avaliacao.texto}
        </p>
      </motion.div>

      {overflows ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`${id}-texto`}
          onClick={() => {
            if (expanded) {
              setExpanded(false);
            } else {
              setClamped(false);
              setExpanded(true);
            }
          }}
          className="mt-3 inline-flex min-h-11 items-center self-start text-sm font-medium text-navy-900 underline decoration-ouro underline-offset-[5px] hover:decoration-2"
        >
          {expanded ? "Ler menos" : "Ler mais"}
        </button>
      ) : (
        <span aria-hidden className="mt-3 block min-h-11" />
      )}

      <footer className="mt-auto flex items-center gap-3 border-t border-[#DFE2E7] pt-5">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy-900 font-serif text-lg font-medium text-ouro"
        >
          {inicial}
        </span>
        <span className="min-w-0 flex-1 text-[0.95rem] font-medium leading-snug text-navy-900">{avaliacao.nome}</span>
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
          <GoogleG className="size-4" />
          <span className="sr-only">Avaliação publicada no </span>
          <span className="hidden sm:inline">Google</span>
          <span className="sr-only sm:hidden">Google</span>
        </span>
      </footer>
    </article>
  );
}
