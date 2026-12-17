import { logoBoxes, monogramPaths, wordmarkPaths } from "./logo-paths";

/**
 * Tela de carregamento: o monograma é desenhado por um traço de luz dourada sobre o azul da
 * marca e ganha o preenchimento metálico; em seguida o nome "Clínica Argento" aparece embaixo,
 * revelado da esquerda para a direita por uma faixa de luz; por fim a tela se dissolve.
 * A composição é a mesma da logo empilhada (posição e escala de logoBoxes.placement).
 *
 * Só CSS (globals.css → "Tela de carregamento"): aparece no primeiro quadro, sem esperar o
 * JavaScript, e sai sozinha em ~3,2 s. Com prefers-reduced-motion não é exibida.
 * O gradiente metálico do monograma (#argento-ouro-metal) vem do <BrandSprite /> do layout.
 */
export function Carregamento() {
  const { full, word, placement } = logoBoxes;
  const d = monogramPaths.join(" ");
  // O tracejado do SVG recomeça em cada subpath; separados, cada traço é desenhado do início ao fim.
  // (Os paths do monograma usam só comandos absolutos, então dividir no "M" é seguro.)
  const partes = d.split(/(?=M)/).filter(Boolean);
  const nome = wordmarkPaths.join(" ");

  return (
    <div aria-hidden className="carregamento">
      <svg viewBox={full.viewBox} className="carregamento-logo" focusable="false">
        <defs>
          {/* Dourado metálico na horizontal, do tamanho do nome */}
          <linearGradient id="carregamento-ouro-nome" x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0" stopColor="#B8913F" />
            <stop offset="0.25" stopColor="#D4AF61" />
            <stop offset="0.5" stopColor="#F6E3A8" />
            <stop offset="0.72" stopColor="#E2C177" />
            <stop offset="1" stopColor="#B8913F" />
          </linearGradient>
          {/* Máscara que revela o nome da esquerda para a direita, com borda suave. O retângulo
              começa todo à esquerda do nome (borda entre x -200 e 0) e anda 1300 unidades. */}
          <linearGradient id="carregamento-revela" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.55" stopColor="#fff" />
            <stop offset="0.65" stopColor="#000" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask
            id="carregamento-mascara-nome"
            maskUnits="userSpaceOnUse"
            x={-60}
            y={-60}
            width={word.width + 120}
            height={word.height + 120}
          >
            <rect className="carregamento-revela" x={-1300} y={-60} width={2000} height={word.height + 120} fill="url(#carregamento-revela)" />
          </mask>
          {/* Faixa de luz que passa por dentro das letras */}
          <linearGradient id="carregamento-faixa" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fffaf0" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
          </linearGradient>
          <clipPath id="carregamento-recorte-nome">
            <path d={nome} />
          </clipPath>
        </defs>

        {/* Monograma */}
        <g transform={`translate(${placement.mono.x} ${placement.mono.y})`}>
          {/* Preenchimento metálico, que surge quando o contorno fecha */}
          <path d={d} className="carregamento-preenchimento" />
          {/* Rastro dourado que vai desenhando o contorno */}
          <g className="carregamento-traco">
            {partes.map((p, i) => (
              <path key={i} d={p} pathLength={1} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          {/* Ponto de luz na frente do rastro */}
          <g className="carregamento-luz">
            {partes.map((p, i) => (
              <path key={i} d={p} pathLength={1} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </g>

        {/* Nome "Clínica Argento": revelado por luz vinda da esquerda */}
        <g transform={`translate(${placement.word.x} ${placement.word.y})`}>
          <g mask="url(#carregamento-mascara-nome)">
            <path d={nome} fill="url(#carregamento-ouro-nome)" />
          </g>
          <g clipPath="url(#carregamento-recorte-nome)">
            <rect
              className="carregamento-faixa"
              x={-260}
              y={-20}
              width={320}
              height={word.height + 40}
              fill="url(#carregamento-faixa)"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
