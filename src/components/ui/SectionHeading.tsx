import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  surface?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

/** Título de seção: linha dourada fina + título + texto de apoio. Sem eyebrows. */
export function SectionHeading({ id, title, intro, surface = "light", align = "left", className }: Props) {
  const dark = surface === "dark";
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      <span aria-hidden className={cn("filete-ouro mb-7 w-14", align === "center" && "mx-auto")} />
      <h2 id={id} className={cn("heading-lg text-balance", dark ? "text-white" : "text-navy-900")}>
        {title}
      </h2>
      {intro ? (
        <p className={cn("mt-5 text-pretty text-lg leading-relaxed", dark ? "text-mist" : "text-ink-muted")}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
