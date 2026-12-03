"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = {
  /** Logo em currentColor: a cor é definida aqui conforme o estado do header. */
  logo: ReactNode;
  /** true quando a hero é escura (heroTema "azul"): header transparente e branco no topo. */
  overDark?: boolean;
};

const SCROLL_LIMIT = 40;

export function Header({ logo, overDark = false }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  /** Desktop (>= 1024px). No mobile, sobre a hero azul, o header rolado fica azul, não branco. */
  const [isLg, setIsLg] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SCROLL_LIMIT));
  useEffect(() => setScrolled(window.scrollY > SCROLL_LIMIT), []);

  // Menu mobile: trava o scroll, fecha com Esc e mantém o foco dentro do painel.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    setIsLg(mq.matches);
    const onChange = () => {
      setIsLg(mq.matches);
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Mobile sobre a hero azul: o header fica sempre escuro e, ao rolar, ganha o fundo da marca
  const azulMobile = overDark && !isLg;
  // Escuro (texto branco) quando: menu aberto, no topo sobre a hero azul, ou azul no mobile
  const dark = open || azulMobile || (overDark && !scrolled);
  const solid = scrolled && !open && !azulMobile;
  const fundoAzul = scrolled && !open && azulMobile;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color,color] duration-300 ease-out",
        dark ? "text-white" : "on-light text-navy-900",
        solid
          ? "border-navy-900/8 bg-white/92 shadow-[0_8px_30px_-20px_rgba(11,31,58,0.35)] backdrop-blur-md"
          : "border-transparent bg-transparent",
        !overDark && !scrolled && !open && "bg-white/0",
      )}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      {/* Fundo da marca do header rolado no mobile (aparece com fade) */}
      {overDark ? (
        <span
          aria-hidden
          className={cn(
            "fundo-argento pointer-events-none absolute! inset-0 -z-10 shadow-[0_10px_30px_-18px_rgba(1,10,18,0.8)] transition-opacity duration-300 lg:hidden",
            fundoAzul ? "opacity-100" : "opacity-0",
          )}
        />
      ) : null}

      {/* Menu mobile: painel em tela cheia, atrás da barra do header */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            ref={panelRef}
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fundo-argento fixed! inset-0 -z-10 h-[100dvh] overflow-y-auto lg:hidden"
          >
            <nav aria-label="Menu mobile" className="container-page flex min-h-full flex-col pb-10 pt-24">
              <ul className="flex flex-col">
                {site.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.08, duration: 0.35 }}
                    className="border-b border-white/10"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-16 items-center text-[1.65rem] font-medium tracking-tight text-white"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <ButtonLink href={site.whatsapp.url} external surface="dark" className="w-full">
                  Agendar avaliação
                </ButtonLink>
                <p className="mt-5 text-center text-sm text-white/75">{site.registries}</p>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="container-page flex h-18 items-center justify-between gap-6 lg:h-20">
        <a
          href="#inicio"
          className="shrink-0 transition-colors duration-300"
          aria-label={`${site.name}, voltar ao início`}
        >
          {logo}
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "relative whitespace-nowrap py-2 text-[0.88rem] xl:text-[0.92rem] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-ouro after:transition-transform after:duration-300 hover:after:scale-x-100",
                    dark ? "text-white/85 hover:text-white" : "text-navy-900/80 hover:text-navy-900",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href={site.whatsapp.url} external className="min-h-11 px-5 text-[0.9rem] xl:px-6">
              Agendar avaliação
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="relative -mr-2 flex size-11 items-center justify-center lg:hidden"
          >
            <span className="relative block h-3 w-6" aria-hidden>
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300",
                  open && "translate-y-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300",
                  open && "-translate-y-1.5 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
