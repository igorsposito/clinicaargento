import fs from "node:fs";
import path from "node:path";

/**
 * Lê largura e altura de um JPEG em /public direto do cabeçalho (marcador SOF),
 * no servidor/build. As versões web já saem com a orientação EXIF aplicada,
 * então as dimensões do cabeçalho são as reais.
 */
export function jpegSize(src: string): { width: number; height: number } | null {
  const file = path.join(process.cwd(), "public", src);
  if (!fs.existsSync(file)) return null;
  const buf = fs.readFileSync(file);
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;

  let offset = 2;
  while (offset < buf.length) {
    if (buf[offset] !== 0xff) return null;
    const marker = buf[offset + 1];
    const length = buf.readUInt16BE(offset + 2);
    // SOF0–SOF15, exceto DHT (C4), JPG (C8) e DAC (CC)
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  return null;
}
