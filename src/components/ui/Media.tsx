import Image from "next/image";
import { resolveAsset } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Placeholder } from "./Placeholder";

type Props = {
  /** Caminho (ou lista de caminhos alternativos) dentro de /public. */
  src: string | readonly string[];
  alt: string;
  sizes: string;
  /** Pré-carrega a imagem (use só na imagem principal acima da dobra). */
  preload?: boolean;
  tone?: "light" | "dark";
  /** Classes do contêiner. Defina a proporção aqui (ex.: aspect-[4/5]). */
  className?: string;
  imageClassName?: string;
  /** Não renderiza contêiner próprio; preenche o pai (que deve ser relative). */
  bare?: boolean;
  placeholderLabel?: "center" | "left" | "right";
};

/**
 * Imagem que se resolve sozinha: usa next/image se o arquivo existir em /public,
 * senão exibe um placeholder elegante com o nome do arquivo esperado.
 */
export function Media({
  src,
  alt,
  sizes,
  preload,
  tone = "light",
  className,
  imageClassName,
  bare,
  placeholderLabel,
}: Props) {
  const resolved = resolveAsset(src);
  const expected = typeof src === "string" ? src : src[0];

  const content = resolved ? (
    <Image
      src={resolved}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className={cn("object-cover", imageClassName)}
    />
  ) : (
    <Placeholder src={expected} alt={alt} tone={tone} labelPosition={placeholderLabel} />
  );

  if (bare) return content;

  return <div className={cn("relative overflow-hidden", className)}>{content}</div>;
}
