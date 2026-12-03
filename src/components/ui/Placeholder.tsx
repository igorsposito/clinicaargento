import { cn } from "@/lib/cn";
import { Monogram } from "@/components/brand/Monogram";

type Props = {
  /** Caminho final esperado, ex.: /imagens/hero/dr-joao-carlos-hero.jpg */
  src: string;
  alt: string;
  tone?: "light" | "dark";
  /** Posição do texto (útil no comparador antes/depois, onde o centro fica sob a alça). */
  labelPosition?: "center" | "left" | "right";
  className?: string;
};

/**
 * Bloco exibido enquanto a foto real não está em /public.
 * Mostra discretamente o nome do arquivo esperado.
 */
export function Placeholder({ src, alt, tone = "light", labelPosition = "center", className }: Props) {
  const parts = src.split("/");
  const file = parts.pop();
  const folder = parts.join("/").replace(/^\//, "");
  const dark = tone === "dark";

  return (
    <div
      role="img"
      aria-label={`${alt} (imagem pendente)`}
      data-placeholder={src}
      className={cn(
        "absolute inset-0 flex items-center justify-center overflow-hidden",
        dark ? "bg-navy-800" : "bg-ivory-200",
        className,
      )}
    >
      {/* Moldura fina */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-3 border md:inset-4",
          dark ? "border-ouro/25" : "border-ouro/45",
        )}
      />
      {/* Brilho suave */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          dark
            ? "bg-[radial-gradient(120%_80%_at_30%_10%,rgba(198,163,106,0.10),transparent_60%)]"
            : "bg-[radial-gradient(120%_80%_at_30%_10%,rgba(255,255,255,0.9),transparent_60%)]",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "flex flex-col items-center gap-2 text-center",
          labelPosition === "center" ? "relative max-w-[85%]" : "absolute top-1/2 w-[42%] -translate-y-1/2",
          labelPosition === "left" && "left-[4%]",
          labelPosition === "right" && "right-[4%]",
        )}
      >
        <Monogram metal className="w-12 md:w-14" />
        <span className="filete-ouro w-10 opacity-70" />
        <span
          className={cn(
            "break-all text-[11px] font-medium tracking-[0.08em]",
            dark ? "text-mist" : "text-ink-muted",
          )}
        >
          {file}
        </span>
        <span
          className={cn(
            "text-[10px] uppercase tracking-[0.16em]",
            dark ? "text-mist/70" : "text-ink-muted/80",
          )}
        >
          {folder}
        </span>
      </span>
    </div>
  );
}
