import type { Metadata } from "next";
import { site } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { Monogram } from "@/components/brand/Monogram";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/Icons";

// O Next responde com status 404 e já injeta <meta name="robots" content="noindex">.
export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "O endereço acessado não existe no site da Clínica Argento.",
};

const atalhos = [
  { label: "Tratamentos", href: "/#tratamentos" },
  { label: "O doutor", href: "/#doutor" },
  { label: "A clínica", href: "/#clinica" },
  { label: "Localização", href: "/#localizacao" },
  { label: "Perguntas frequentes", href: "/#duvidas" },
];

export default function NotFound() {
  return (
    <main
      id="conteudo"
      className="fundo-argento flex min-h-svh flex-col overflow-hidden text-white"
    >
      <Monogram
        metal
        className="pointer-events-none absolute -right-24 -top-16 w-[30rem] opacity-[0.08] md:w-[48rem]"
      />

      <div className="container-page relative pt-8">
        <a href="/" aria-label={`${site.name}, voltar ao início`} className="inline-block">
          <Logo layout="horizontal" label={null} className="h-11 text-white lg:h-[3.25rem]" />
        </a>
      </div>

      <div className="container-page relative flex flex-1 flex-col justify-center py-20">
        <div className="max-w-2xl">
          <h1 className="heading-xl animate-rise text-balance">
            Esta página <span className="accent texto-ouro">não foi encontrada</span>.
          </h1>
          <p
            className="animate-rise mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/75"
            style={{ animationDelay: "120ms" }}
          >
            O endereço pode ter mudado ou foi digitado com algum detalhe diferente. Volte ao início
            ou fale com a equipe: a gente ajuda a encontrar o que você procura.
          </p>

          <div
            className="animate-rise mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ animationDelay: "200ms" }}
          >
            <ButtonLink href="/">
              Voltar ao início
              <ButtonArrow />
            </ButtonLink>
            <ButtonLink
              href={site.whatsapp.url}
              external
              variant="outline"
              surface="dark"
              ariaLabel="Falar com a clínica pelo WhatsApp (abre em nova aba)"
            >
              <WhatsAppIcon className="size-[1.1rem] text-ouro" />
              Falar pelo WhatsApp
            </ButtonLink>
          </div>

          <nav
            aria-label="Atalhos do site"
            className="animate-rise mt-14 border-t border-white/10 pt-8"
            style={{ animationDelay: "280ms" }}
          >
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {atalhos.map((a) => (
                <li key={a.href}>
                  <a
                    href={a.href}
                    className="inline-flex min-h-11 items-center text-mist underline decoration-ouro/0 underline-offset-[6px] transition-colors duration-300 hover:text-white hover:decoration-ouro"
                  >
                    {a.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <p className="container-page relative pb-8 text-sm text-mist">{site.registries}</p>
    </main>
  );
}
