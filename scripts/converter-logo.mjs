/**
 * Converte imagens/Clínica Argento_/VETOR.pdf em dados SVG para os componentes
 * <Logo /> e <Monogram />, e gera o favicon (src/app/icon.svg).
 *
 * O PDF tem um único content stream com paths preenchidos (m/l/c/h/f).
 * O 1º path é o monograma "A"; os demais formam "CLÍNICA ARGENTO" e os filetes.
 *
 * Uso: node scripts/converter-logo.mjs
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pdfPath = path.join(root, "imagens", "Clínica Argento_", "VETOR.pdf");

const buf = fs.readFileSync(pdfPath);
const raw = buf.toString("latin1");

// Localiza o content stream da página
const pageMatch = raw.match(/\/Contents\s+(\d+)\s+0\s+R/);
if (!pageMatch) throw new Error("Content stream não encontrado no PDF");
const objStart = raw.indexOf(`${pageMatch[1]} 0 obj`);
const streamKw = raw.indexOf("stream", objStart);
const dataStart = raw.indexOf("\n", streamKw) + 1;
const dataEnd = raw.indexOf("endstream", dataStart);
const content = zlib.inflateSync(buf.subarray(dataStart, dataEnd)).toString("latin1");

// Lê os paths
const tokens = content.split(/\s+/).filter(Boolean);
const paths = [];
let stack = [];
let current = [];
for (const t of tokens) {
  if (/^-?[\d.]+$/.test(t)) {
    stack.push(parseFloat(t));
    continue;
  }
  switch (t) {
    case "m":
    case "l":
      current.push([t.toUpperCase(), ...stack]);
      break;
    case "c":
      current.push(["C", ...stack]);
      break;
    case "h":
      current.push(["Z"]);
      break;
    case "f":
    case "f*":
      paths.push(current);
      current = [];
      break;
    default:
      break; // cm, rg: a matriz é praticamente uma escala uniforme com eixo Y já "para baixo"
  }
  stack = [];
}

// Bounding box exata (amostrando as curvas)
function bbox(cmds) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let px = 0, py = 0;
  const add = (x, y) => {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  };
  for (const [op, ...a] of cmds) {
    if (op === "M" || op === "L") { add(a[0], a[1]); [px, py] = a; }
    if (op === "C") {
      for (let i = 1; i <= 24; i++) {
        const t = i / 24, u = 1 - t;
        add(
          u * u * u * px + 3 * u * u * t * a[0] + 3 * u * t * t * a[2] + t * t * t * a[4],
          u * u * u * py + 3 * u * u * t * a[1] + 3 * u * t * t * a[3] + t * t * t * a[5],
        );
      }
      [px, py] = [a[4], a[5]];
    }
  }
  return { minX, minY, maxX, maxY };
}

function union(boxes) {
  return boxes.reduce((acc, b) => ({
    minX: Math.min(acc.minX, b.minX), minY: Math.min(acc.minY, b.minY),
    maxX: Math.max(acc.maxX, b.maxX), maxY: Math.max(acc.maxY, b.maxY),
  }));
}

const r = (n) => Math.round(n * 10) / 10;

function toD(cmds, ox, oy) {
  return cmds
    .map(([op, ...a]) => {
      if (op === "Z") return "Z";
      const pts = [];
      for (let i = 0; i < a.length; i += 2) pts.push(`${r(a[i] - ox)} ${r(a[i + 1] - oy)}`);
      return op + pts.join(" ");
    })
    .join("");
}

const pad = 2;
const monoBox = bbox(paths[0]);
const fullBox = union(paths.map(bbox));

function build(list, box) {
  const ox = box.minX - pad, oy = box.minY - pad;
  const w = r(box.maxX - box.minX + pad * 2), h = r(box.maxY - box.minY + pad * 2);
  return { viewBox: `0 0 ${w} ${h}`, width: w, height: h, d: list.map((p) => toD(p, ox, oy)) };
}

const full = build(paths, fullBox);
const mono = build([paths[0]], monoBox);
// Só o texto "CLÍNICA ARGENTO" e os filetes, para a composição horizontal do header
const word = build(paths.slice(1), union(paths.slice(1).map(bbox)));

// Posição do monograma e do texto dentro da logo completa (empilhada)
const wordBox = union(paths.slice(1).map(bbox));
const placement = {
  mono: { x: r(monoBox.minX - fullBox.minX), y: r(monoBox.minY - fullBox.minY) },
  word: { x: r(wordBox.minX - fullBox.minX), y: r(wordBox.minY - fullBox.minY) },
};
const strip = ({ d, ...rest }) => rest;

const out = `// Gerado por scripts/converter-logo.mjs a partir de VETOR.pdf. Não edite à mão.
export const monogramPaths: readonly string[] = ${JSON.stringify(mono.d)};
export const wordmarkPaths: readonly string[] = ${JSON.stringify(word.d)};
export const logoBoxes = ${JSON.stringify({ full: strip(full), mono: strip(mono), word: strip(word), placement })} as const;
`;
fs.mkdirSync(path.join(root, "src", "components", "brand"), { recursive: true });
fs.writeFileSync(path.join(root, "src", "components", "brand", "logo-paths.ts"), out);

// SVGs avulsos (para uso fora do site: redes, assinaturas de e-mail etc.)
const svg = (data, fill) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${data.viewBox}"><g fill="${fill}">${data.d
    .map((d) => `<path d="${d}"/>`)
    .join("")}</g></svg>\n`;
const logoDir = path.join(root, "public", "imagens", "logo");
fs.mkdirSync(logoDir, { recursive: true });
fs.writeFileSync(path.join(logoDir, "logo.svg"), svg(full, "#0B1F3A"));
fs.writeFileSync(path.join(logoDir, "logo-branca.svg"), svg(full, "#FFFFFF"));
fs.writeFileSync(path.join(logoDir, "monograma.svg"), svg(mono, "#D4AF61"));

// Favicon: "A" dourado sobre #0B1F3A, centralizado com respiro
const size = Math.max(mono.width, mono.height) * 1.12;
const tx = r((size - mono.width) / 2), ty = r((size - mono.height) / 2);
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r(size)} ${r(size)}"><rect width="${r(size)}" height="${r(size)}" rx="${r(size * 0.18)}" fill="#0B1F3A"/><g transform="translate(${tx} ${ty})" fill="#D4AF61"><path d="${mono.d[0]}"/></g></svg>\n`;
fs.writeFileSync(path.join(root, "src", "app", "icon.svg"), icon);

console.log(`Paths: ${paths.length}`);
console.log(`Logo completa: ${full.viewBox}`);
console.log(`Monograma: ${mono.viewBox}`);
console.log(`Texto: ${word.viewBox}`);
