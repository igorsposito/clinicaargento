import { logoBoxes, monogramPaths, wordmarkPaths } from "./logo-paths";

/**
 * Define os vetores da marca uma única vez na página (<symbol>), para que
 * <Logo /> e <Monogram /> possam reutilizá-los com <use> sem repetir os paths.
 * As cores vêm de currentColor. O monograma aceita também o dourado metálico
 * (<Monogram metal />), que troca o preenchimento pela variável --mono-fill.
 */
export function BrandSprite() {
  return (
    <svg
      aria-hidden
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        {/* Mesmas paradas de --ouro-metal (globals.css), na diagonal do monograma */}
        <linearGradient
          id="argento-ouro-metal"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={logoBoxes.mono.width}
          y2={logoBoxes.mono.height}
        >
          <stop offset="0" stopColor="#9C7631" />
          <stop offset="0.22" stopColor="#D4AF61" />
          <stop offset="0.45" stopColor="#F6E3A8" />
          <stop offset="0.58" stopColor="#E2C177" />
          <stop offset="0.78" stopColor="#B8913F" />
          <stop offset="1" stopColor="#8A6426" />
        </linearGradient>
      </defs>
      <symbol id="argento-mono" viewBox={logoBoxes.mono.viewBox}>
        {monogramPaths.map((d, i) => (
          <path key={i} d={d} style={{ fill: "var(--mono-fill, currentColor)" }} />
        ))}
      </symbol>
      <symbol id="argento-word" viewBox={logoBoxes.word.viewBox}>
        {wordmarkPaths.map((d, i) => (
          <path key={i} d={d} fill="currentColor" />
        ))}
      </symbol>
    </svg>
  );
}
