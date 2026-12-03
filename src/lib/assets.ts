import fs from "node:fs";
import path from "node:path";

/**
 * Verifica, no servidor/build, se um arquivo existe em /public.
 * É isso que permite trocar placeholders por fotos reais sem mexer no código:
 * se o arquivo estiver na pasta, o site usa a foto; se não, mostra o placeholder.
 */
const cache = new Map<string, boolean>();

export function assetExists(src: string): boolean {
  if (process.env.NODE_ENV === "production" && cache.has(src)) return cache.get(src)!;
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));
  cache.set(src, exists);
  return exists;
}

/** Retorna o primeiro caminho existente de uma lista (ex.: logo.svg ou logo.png). */
export function resolveAsset(candidates: string | readonly string[]): string | null {
  const list = typeof candidates === "string" ? [candidates] : candidates;
  return list.find(assetExists) ?? null;
}
