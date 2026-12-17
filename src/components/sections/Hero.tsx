import { images, site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Media } from "@/components/ui/Media";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Monogram } from "@/components/brand/Monogram";
import { HeroParallax } from "./HeroParallax";

const fotoAlt = `${site.doctor.name} de jaleco azul-marinho, apoiado na cadeira odontológica do consultório da Clínica Argento`;

/**
 * Hero: texto à esquerda, foto do doutor em quadro à direita com a placa do nome no canto
 * inferior esquerdo, e a linha com o monograma e a frase da marca abaixo dos botões.
 * A composição é a mesma nos dois temas (site.heroTema); muda só a ambientação:
 * - "azul": fundo da marca (.fundo-argento), textos claros, moldura fantasma dourada atrás
 *   da foto, placa branca. Header transparente por cima.
 *   Abaixo de 1024px: a foto vira o fundo do topo (tela cheia, ~75svh, aproximada 1.3x) com
 *   degradê azul subindo; o título entra por cima da parte azul, seguido dos botões e da
 *   assinatura (a placa vira assinatura no fim). Parágrafo e frase sob o título só no desktop.
 * - "claro": fundo branco com faixa off-white à direita, placa azul-marinho.
 */
export function Hero() {
  const azul = site.heroTema === "azul";

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className={cn("relative overflow-hidden", azul ? "fundo-argento hero-azul" : "fundo-claro bg-white")}
    >
      {azul ? (
        /* Monograma grande em dourado metálico, bem sutil, entre o texto e a foto (só desktop) */
        <div aria-hidden className="hidden lg:block">
          <Monogram
            metal
            className="pointer-events-none absolute left-[28%] top-1/2 w-[56rem] max-w-none -translate-y-1/2 opacity-[0.08]"
          />
        </div>
      ) : (
        /* Faixa off-white de fundo, à direita, no desktop */
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[42%] bg-ivory lg:block" />
      )}

      {azul ? (
        /* Mobile/tablet: foto como fundo do topo, sem quadro e sem parallax */
        <div className="relative h-[75svh] w-full overflow-hidden lg:hidden">
          <div className="hero-foto-mobile absolute inset-0">
            <Media
              bare
              src={images.hero}
              alt={fotoAlt}
              sizes="(min-width: 1024px) 16px, 130vw"
              prioridade
              tone="dark"
              imageClassName="object-[center_20%]"
            />
          </div>
          {/* Degradê escuro no topo, para o header transparente ficar legível */}
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-[120px] bg-[linear-gradient(to_bottom,rgb(2_13_23/0.55),transparent)]"
          />
          {/* Degradê azul subindo pela metade de baixo, terminando na cor do fundo da seção */}
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_35%,rgb(4_35_60/0.6)_55%,#04233C_75%,#020D17_100%)]"
          />
          {/* Mesma granulação do .fundo-argento, cobrindo a foto e o degradê */}
          <span aria-hidden className="granulacao-argento absolute inset-0" />
        </div>
      ) : null}

      <div
        className={cn(
          "container-page relative grid gap-12 pb-16 lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-20 lg:pt-28",
          azul ? "hero-texto-mobile max-lg:px-5" : "pt-28 md:pt-32",
        )}
      >
        <div className="lg:col-span-6 lg:pr-6">
          <div className="animate-rise" style={azul ? { animationDelay: "var(--hero-texto, 0ms)" } : undefined}>
            <h1
              id="hero-title"
              className={cn(
                "heading-xl text-balance",
                azul ? "text-white max-lg:text-[clamp(2.2rem,8vw,3rem)] max-lg:leading-[1.08]" : "text-navy-900",
              )}
            >
              Implantes e <span className="accent texto-ouro">lentes em porcelana</span>,
              planejados em cada detalhe.
            </h1>
          </div>

          {/* No mobile (tema azul) o parágrafo sai: título → botões → assinatura */}
          <div
            className={cn("animate-rise", azul && "hidden lg:block")}
            style={{ animationDelay: azul ? "calc(var(--hero-texto, 0ms) + 120ms)" : "120ms" }}
          >
            <p
              className={cn(
                "mt-7 max-w-xl text-pretty text-lg leading-relaxed",
                azul ? "text-white/75" : "text-ink-muted",
              )}
            >
              Na Clínica Argento, na Vila Andrade, zona sul de São Paulo, o tratamento começa por uma
              avaliação atenta e segue um planejamento individual, conduzido pelo {site.doctor.name}.
            </p>
          </div>

          <div
            className="animate-rise"
            style={{ animationDelay: azul ? "calc(var(--hero-texto, 0ms) + 200ms)" : "200ms" }}
          >
            <div
              className={cn(
                "mt-10 flex flex-col gap-4",
                azul ? "max-lg:mt-7 lg:flex-row lg:items-center lg:gap-7" : "sm:flex-row sm:items-center sm:gap-7",
              )}
            >
              <ButtonLink href={site.whatsapp.url} external className={azul ? "max-lg:w-full" : undefined}>
                Agendar avaliação pelo WhatsApp
                <ButtonArrow />
              </ButtonLink>
              <ButtonLink
                href="#tratamentos"
                variant="text"
                surface={azul ? "dark" : "light"}
                className={azul ? "self-center lg:self-auto" : "self-start sm:self-auto"}
              >
                Conhecer os tratamentos
              </ButtonLink>
            </div>
          </div>

          <div
            className="animate-rise"
            style={{ animationDelay: azul ? "calc(var(--hero-texto, 0ms) + 280ms)" : "280ms" }}
          >
            <div className={cn("mt-14", azul && "max-lg:mt-10")}>
              {azul ? (
                <span aria-hidden className="block h-px w-full [background-image:var(--ouro-metal)]" />
              ) : (
                <span aria-hidden className="block h-px w-full bg-navy-900/10" />
              )}
              {azul ? (
                /* Mobile: a placa do nome vira a assinatura, acima da linha do monograma */
                <div className="pt-7 lg:hidden">
                  <p className="text-[1.05rem] font-medium text-white">{site.doctor.name}</p>
                  <p className="mt-1 text-sm text-white/70">
                    {site.doctor.role} · {site.doctor.cro}
                  </p>
                </div>
              ) : null}
              <div className={cn("flex items-center gap-5 pt-7", azul && "max-lg:pt-5")}>
                {azul ? (
                  <Monogram metal className="w-14 shrink-0" />
                ) : (
                  <Monogram className="w-14 shrink-0 text-ouro-escuro" />
                )}
                <p
                  className={cn(
                    "text-[0.95rem] leading-snug",
                    azul ? "text-white/80" : "text-navy-900",
                  )}
                >
                  {site.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className={cn("animate-rise relative lg:col-span-6", azul && "hero-entra-depois hidden lg:block")}
          style={{ animationDelay: "100ms" }}
        >
          <div className="relative mx-auto max-w-xl lg:ml-auto lg:mr-0">
            {azul ? (
              /* Moldura fantasma: filete dourado de 1px deslocado 16px para a direita e para baixo */
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 aspect-[4/5] translate-x-4 translate-y-4 rounded-2xl border border-ouro/70"
              />
            ) : null}

            <HeroParallax
              className={cn(
                "relative isolate aspect-[4/5] overflow-hidden rounded-2xl",
                azul ? "bg-navy-800 shadow-[0_40px_80px_-30px_rgba(1,10,18,0.85)]" : "bg-ivory-200",
              )}
            >
              <Media
                bare
                src={images.hero}
                alt={fotoAlt}
                sizes={
                  azul
                    ? "(min-width: 1280px) 576px, (min-width: 1024px) 45vw, 16px"
                    : "(min-width: 1280px) 576px, (min-width: 1024px) 45vw, (min-width: 640px) 576px, 100vw"
                }
                prioridade
                tone={azul ? "dark" : "light"}
                imageClassName="object-[30%_30%]"
              />
            </HeroParallax>

            {/* Assinatura do doutor sobre a foto */}
            <div
              className={cn(
                "relative -mt-10 ml-6 mr-0 px-6 py-5 sm:absolute sm:-bottom-8 sm:-left-8 sm:m-0 sm:max-w-xs md:px-7 md:py-6",
                azul
                  ? "bg-white text-navy-900 shadow-[0_24px_48px_-24px_rgba(1,10,18,0.7)]"
                  : "bg-navy-900 text-white",
              )}
            >
              <p className="text-[1.05rem] font-medium">{site.doctor.name}</p>
              <p className={cn("mt-1 text-sm", azul ? "text-ink-muted" : "text-mist")}>
                {site.doctor.role} · {site.doctor.cro}
              </p>
              {azul ? (
                <span aria-hidden className="absolute left-0 top-0 h-[2px] w-12 bg-ouro" />
              ) : (
                <span aria-hidden className="filete-ouro absolute left-0 top-0 w-12" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
