import { logoBoxes, monogramPaths } from "./logo-paths";

/**
 * Tela de carregamento: o monograma é desenhado por um traço de luz dourada sobre o azul da
 * marca, ganha o preenchimento metálico e a tela se dissolve revelando a hero.
 *
 * Só CSS (globals.css → "Tela de carregamento"): aparece no primeiro quadro, sem esperar o
 * JavaScript, e sai sozinha em ~2,2 s. Com prefers-reduced-motion não é exibida.
 * O gradiente metálico (#argento-ouro-metal) vem do <BrandSprite /> do layout.
 */
export function Carregamento() {
  const d = monogramPaths.join(" ");
  // O tracejado do SVG recomeça em cada subpath; separados, cada traço é desenhado do início ao fim.
  // (Os paths do monograma usam só comandos absolutos, então dividir no "M" é seguro.)
  const partes = d.split(/(?=M)/).filter(Boolean);
  return (
    <div aria-hidden className="carregamento">
      <svg viewBox={logoBoxes.mono.viewBox} className="carregamento-monograma" focusable="false">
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
      </svg>
    </div>
  );
}
