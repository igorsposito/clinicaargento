# Clínica Argento — site institucional

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Vercel Analytics e Speed Insights.
No ar em https://www.argentoclinica.com.br (o domínio sem www redireciona para o www).
Projeto Ágave Lab.

## Rodar localmente

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # build de produção
npm start            # serve o build
```

Requer Node 20.9+.

## Publicar na Vercel

1. Suba o projeto para um repositório Git (GitHub, GitLab ou Bitbucket).
   A pasta `/imagens` da raiz (material bruto, 1 GB+) já está no `.gitignore` e no `.vercelignore`.
2. Na Vercel: **Add New → Project**, importe o repositório. O framework (Next.js) é detectado
   automaticamente.
3. Em **Settings → Domains**, conecte o domínio e confira `url` em `src/config/site.ts`
   (canonical, Open Graph, sitemap e JSON-LD saem dele).
4. Em **Analytics** e **Speed Insights**, ative a coleta (os componentes já estão no layout,
   em `src/components/analytics/Rastreamento.tsx`).

### Variáveis de ambiente (todas opcionais)

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_GA_ID` | ID do Google Analytics 4 (`G-XXXXXXX`). Sem ela, o GA4 não é carregado. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Código da meta tag do Google Search Console (se não verificar pelo DNS). |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Código `msvalidate.01` do Bing Webmaster Tools. |

Depois de criar ou mudar uma variável, faça um novo deploy.

Pela CLI: `npm i -g vercel && vercel --prod`.

## Onde mexer

| O quê | Onde |
|---|---|
| WhatsApp, mensagem, endereço, mapa, redes, registros, domínio | `src/config/site.ts` |
| Caminhos das imagens | `src/config/site.ts` → `images` |
| Horário de atendimento (Localização, rodapé e JSON-LD) | `src/config/site.ts` → `horario` · horários do JSON-LD em `src/components/JsonLd.tsx` |
| Avaliações do Google (textos, nota, links) | `src/config/avaliacoes.ts` |
| Cores e fontes (tokens) | `src/app/globals.css` → `@theme` · fontes em `src/app/layout.tsx` |
| Seções | `src/components/sections/` (uma por arquivo) |
| Title e description de busca | `src/config/site.ts` → `seo` |
| Metadata, Open Graph e Twitter | `src/app/layout.tsx` · JSON-LD em `src/components/JsonLd.tsx` |
| Perguntas frequentes (seção e schema FAQPage) | `src/config/faq.ts` |
| Sitemap, robots, manifest, 404 | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `not-found.tsx` |
| Eventos de conversão (cliques em WhatsApp, Instagram, mapa) | `src/components/analytics/Rastreamento.tsx` |

Mapa de keywords, relatório do SEO e checklist off-page: [docs/SEO.md](docs/SEO.md).

## Imagens

Os originais (5–28 MB cada) ficam em `imagens/` na raiz, **fora do Git e da Vercel**
(`.gitignore` e `.vercelignore`). O site usa só as versões web em `public/imagens/`,
geradas por script:

```bash
npm run imagens   # scripts/otimizar-imagens.mjs: máx. 2000 px, JPEG q82 progressivo, EXIF aplicado
npm run logo      # scripts/converter-logo.mjs: VETOR.pdf → componentes <Logo /> e <Monogram /> + favicon
```

- O mapeamento original → destino está no topo de `scripts/otimizar-imagens.mjs`.
- **Galeria (marquee):** a lista fica em `src/config/galeria.ts`. Para adicionar ou remover uma foto,
  edite a lista e rode `npm run imagens`. Largura e altura são lidas do arquivo no build.
- O script recusa as fotos que mostram a frase "Você é seu melhor investimento"
  (Ensaio Corporativo-2, -30, "Ensaio Corporativo.JPEG", Marca Pessoal-6 e -7).
- A logo é vetorial e usa `currentColor`: `<Logo className="text-navy-900" />`,
  `<Logo layout="horizontal" />` e `<Monogram metal />`.
  SVGs avulsos para outros usos: `public/imagens/logo/`.
- Só o Dr. João Carlos pode ser nomeado em textos alternativos e legendas; as demais pessoas
  das fotos são da equipe, sem nome informado.

### Especialistas parceiros (pendente)

Dentistas que atendem na clínica em datas específicas. Os dados (nome, CRO, especialidade e
o que atendem) ficam em `src/config/parceiros.ts`; o botão de cada card abre o WhatsApp da
clínica já perguntando pela agenda daquele profissional. As fotos vão em
`public/imagens/parceiros/` como `dentista-01.jpg` … `dentista-03.jpg` (4:5, rosto
centralizado). Enquanto não existirem, o card mostra um espaço reservado com o nome do arquivo.
Para mais ou menos parceiros, edite a lista no mesmo arquivo.

## Placeholders a substituir

Busque por `[PLACEHOLDER]` no projeto para encontrar todos.
