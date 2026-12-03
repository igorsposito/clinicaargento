/**
 * Gera as versões web das fotos a partir dos originais (que NÃO vão para o Git/Vercel).
 *
 * - Máx. 2000 px no lado maior, JPEG qualidade 82, progressivo (mozjpeg)
 * - Respeita a orientação EXIF e remove metadados (GPS, câmera etc.)
 * - Imagem de compartilhamento (og-image.jpg) recortada em 1200 × 630
 *
 * Uso: npm run imagens
 * Origem padrão: ./imagens/Ensaio de fotos_  (ou defina ORIGEM=/caminho/para/os/originais)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { galeria } from "../src/config/galeria.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origem = process.env.ORIGEM ?? path.join(root, "imagens", "Ensaio de fotos_");
const destino = path.join(root, "public", "imagens");

const MAX = 2000;

/**
 * Fotos que mostram a frase "Você é seu melhor investimento" (risco com a publicidade
 * do CFO). O script se recusa a processá-las.
 */
const PROIBIDAS = new Set([
  "João _ Ensaio Corporativo-2.JPEG",
  "João _ Ensaio Corporativo-30.JPEG",
  "João _ Ensaio Corporativo.JPEG",
  "João - Marca Pessoal-6.JPEG",
  "João - Marca Pessoal-7.JPEG",
]);
const JPEG = { quality: 82, progressive: true, mozjpeg: true };

/** [arquivo original, destino relativo a public/imagens, opções] */
const mapa = [
  ["_MG_8473-Editar.JPEG", "hero/dr-joao-carlos-hero.jpg"],
  ["_MG_8827-Editar.JPEG", "doutor/dr-joao-carlos-retrato.jpg"],
  ["João - Marca Pessoal.JPEG", "doutor/dr-joao-carlos-mesa.jpg"],
  ["João _ Ensaio Corporativo-38.JPEG", "clinica/recepcao-01.jpg"],
  ["João _ Ensaio Corporativo-36.JPEG", "clinica/recepcao-02.jpg"],
  ["João _ Ensaio Corporativo-35.JPEG", "clinica/consultorio-01.jpg"],
  ["João _ Ensaio Corporativo-23.JPEG", "clinica/detalhe-marca.jpg"],
  ["João _ Ensaio Corporativo-31.JPEG", "doutor/placa-consultorio.jpg"],
  ["João - Marca Pessoal-5.JPEG", "faq/dr-joao-carlos.jpg"],
  ["João _ Ensaio Corporativo-17.JPEG", "conteudo/dente-perdido.jpg"],
  ["João _ Ensaio Corporativo-8.JPEG", "conteudo/clareamento.jpg"],
  ["João _ Ensaio Corporativo-28.JPEG", "conteudo/consulta.jpg"],
  ["João _ Ensaio Corporativo-34.JPEG", "clinica/consultorio-02.jpg"],
  ["_MG_8794-Editar.jpg", "clinica/equipe.jpg"],
  ["João _ Ensaio Corporativo-16.JPEG", "tratamentos/lentes.jpg"],
  ["João _ Ensaio Corporativo-17.JPEG", "tratamentos/implantes.jpg"],
  ["João _ Ensaio Corporativo-18.JPEG", "tratamentos/reabilitacao.jpg"],
  ["João _ Ensaio Corporativo-7.JPEG", "tratamentos/clareamento.jpg"],
  ["João _ Ensaio Corporativo-43.JPEG", "localizacao/entrada.jpg"],
  ["João _ Ensaio Corporativo-40.JPEG", "cta/recepcao-entrada.jpg"],
  [
    "_MG_8839-Editar.JPEG",
    "og/og-image.jpg",
    // Recorte 1200 × 630 centralizado no doutor.
    // focoX/focoY: centro do recorte em fração da largura/altura da foto (0–1).
    { og: { width: 1200, height: 630, focoX: 0.5, focoY: 0.36 } },
  ],
  // Galeria em marquee: lista em src/config/galeria.ts
  ...galeria.map((f) => [f.original, f.arquivo.replace("/imagens/", "")]),
];

function kb(bytes) {
  return `${(bytes / 1024).toFixed(0)} KB`;
}

async function processar([arquivo, saida, opcoes = {}]) {
  const entrada = path.join(origem, arquivo);
  const alvo = path.join(destino, saida);
  if (PROIBIDAS.has(arquivo)) {
    throw new Error(`"${arquivo}" mostra a frase "Você é seu melhor investimento" e não pode ser usada.`);
  }
  if (!fs.existsSync(entrada)) {
    console.warn(`  ausente: ${arquivo}`);
    return null;
  }
  fs.mkdirSync(path.dirname(alvo), { recursive: true });

  let img = sharp(entrada, { failOn: "none" }).rotate(); // aplica a orientação EXIF

  if (opcoes.recorte) {
    // Recorte em frações da foto (já rotacionada)
    const girada = await img.raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = girada.info;
    const c = opcoes.recorte;
    img = sharp(girada.data, { raw: girada.info }).extract({
      left: Math.round(W * c.left),
      top: Math.round(H * c.top),
      width: Math.round(W * c.width),
      height: Math.round(H * c.height),
    });
  }

  if (opcoes.og) {
    const { width, height, focoX, focoY } = opcoes.og;
    // Dimensões já com a rotação EXIF aplicada
    const { info } = await img.clone().raw().toBuffer({ resolveWithObject: true });
    const escala = Math.max(width / info.width, height / info.height);
    const w = Math.round(info.width * escala);
    const h = Math.round(info.height * escala);
    const left = Math.min(Math.max(Math.round(w * focoX - width / 2), 0), w - width);
    const top = Math.min(Math.max(Math.round(h * focoY - height / 2), 0), h - height);
    const redim = await img.resize(w, h).raw().toBuffer({ resolveWithObject: true });
    img = sharp(redim.data, { raw: redim.info }).extract({ left, top, width, height });
  } else {
    img = img.resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true });
  }

  const info = await img.jpeg(JPEG).toFile(alvo);
  const original = fs.statSync(entrada).size;
  console.log(
    `  ${saida.padEnd(38)} ${`${info.width}×${info.height}`.padEnd(11)} ${kb(info.size).padStart(8)}   (original ${(original / 1048576).toFixed(1)} MB)`,
  );
  return info.size;
}

console.log(`Origem:  ${origem}\nDestino: ${destino}\n`);
let total = 0;
for (const item of mapa) total += (await processar(item)) ?? 0;
console.log(`\nTotal gerado: ${kb(total)}`);
