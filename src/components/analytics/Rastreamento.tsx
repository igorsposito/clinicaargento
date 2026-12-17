"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";

/** ID do GA4 (G-XXXXXXX), definido na Vercel. Sem ele, o Google Analytics não é carregado. */
const gaId = process.env.NEXT_PUBLIC_GA_ID;

type Conversao = "whatsapp" | "instagram" | "mapa" | "avaliacoes_google";

function classificar(href: string): Conversao | null {
  if (href.includes("wa.me/")) return "whatsapp";
  if (href.includes("instagram.com/")) return "instagram";
  if (href.includes("google.com/maps") || href.includes("waze.com/")) return "mapa";
  if (href.includes("search.google.com/local")) return "avaliacoes_google";
  return null;
}

/**
 * Analytics do site: Vercel Web Analytics + Speed Insights (Core Web Vitals reais) e, se houver
 * NEXT_PUBLIC_GA_ID, Google Analytics 4.
 *
 * Cada clique em WhatsApp, Instagram, mapa ou avaliações vira um evento com a seção de origem
 * (ex.: whatsapp em "inicio", "tratamentos", "parceiros"). No GA4, o WhatsApp é registrado como
 * "generate_lead", o evento recomendado para contato, que pode ser marcado como conversão.
 */
export function Rastreamento() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const tipo = classificar(link.href);
      if (!tipo) return;

      const secao =
        link.closest("section[id]")?.id ??
        (link.closest("header") ? "header" : link.closest("footer") ? "rodape" : "flutuante");
      const props = { secao, texto: (link.getAttribute("aria-label") ?? link.textContent ?? "").trim().slice(0, 80) };

      track(`clique_${tipo}`, props);
      if (gaId) {
        sendGAEvent("event", tipo === "whatsapp" ? "generate_lead" : `clique_${tipo}`, {
          method: tipo,
          secao: props.secao,
          link_text: props.texto,
        });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <>
      <Analytics />
      <SpeedInsights />
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </>
  );
}
