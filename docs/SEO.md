# SEO — Clínica Argento

Protocolo de SEO Final aplicado em 17/12/2026. Site de página única em
https://www.argentoclinica.com.br (o domínio sem www redireciona com 308 para o www).

## Dados usados

| Item | Valor |
|---|---|
| Empresa | Clínica Argento (CRO 038985). Responsável técnico: Dr. João Carlos Nascimento, CROSP 155.686 |
| Endereço | Av. Giovanni Gronchi, 6195, 6º andar, conj. 615, Ed. Giovanni Gronchi Offices Center, Vila Andrade, São Paulo – SP, 05724-003 |
| Coordenadas | -23.63389, -46.73687 (OpenStreetMap, nº 6195) |
| Atendimento | Local: Vila Andrade e região, zona sul de São Paulo |
| Serviços | Implantes dentários, lentes em porcelana, reabilitação oral, clareamento dental, bruxismo |
| Idioma | Português (pt-BR) |
| Contato | WhatsApp (11) 97784-9449 · Instagram @clinica.argento e @drjoaocarlosargento |
| Horário | Seg a sex 9h–20h · Sáb 9h–13h |

## Mapa de keywords

Página única: cada seção trabalha um grupo de termos. Âncoras indicadas entre parênteses.

| URL / seção | Keyword principal | Secundárias | Cauda longa |
|---|---|---|---|
| `/` (title, description, hero) | dentista Vila Andrade | dentista zona sul São Paulo, clínica odontológica Vila Andrade | dentista perto do Giovanni Gronchi |
| `/#tratamento-lentes` | lentes em porcelana | lentes de contato dental, facetas de porcelana | lentes em porcelana exigem desgaste dos dentes |
| `/#tratamento-implantes` | implante dentário São Paulo | implantes dentários Vila Andrade, implante unitário | quem pode fazer implante dentário |
| `/#tratamentos` (demais) | reabilitação oral | clareamento dental, bruxismo, placa miorrelaxante | clareamento em consultório ou caseiro |
| `/#doutor` | Dr. João Carlos Nascimento | dentista implantes Vila Andrade | — |
| `/#localizacao` | dentista Vila Andrade | dentista Morumbi, dentista Panamby | clínica odontológica Giovanni Gronchi |
| `/#duvidas` | — | — | como funciona a primeira avaliação no dentista, quanto tempo leva um tratamento dentário |

Por regra do CFO, nenhum texto usa preço, promessa de resultado ou superlativo. "Implantodontista"
não entra em título nem em keyword enquanto a especialidade não estiver registrada no CRO.

## O que foi feito

**Técnico**
- Canonical, Open Graph, sitemap, robots e JSON-LD apontavam para `www.clinicaargento.com.br`,
  domínio que não é o do site. Agora todos usam `www.argentoclinica.com.br`.
- Title com 55 caracteres e description com 136, com cidade, bairro e serviços.
- Open Graph e Twitter completos (imagem 1200×630 com alt, locale pt_BR).
- `robots`: index, follow, `max-image-preview:large`. Não havia nenhum `noindex` no site; só a
  página 404 tem, como deve ser.
- Sitemap com sitemap de imagens (11 fotos principais).
- Favicon `.ico` (16, 32, 48), ícone SVG, apple-touch-icon 180 px e `manifest.webmanifest` com
  ícones 192, 512 e maskable.
- Página 404 na identidade do site, com status HTTP 404 real, `noindex`, botão para o início,
  atalhos para as seções e WhatsApp.
- Meta tags de SEO local: `geo.region`, `geo.placename`, `geo.position`, `ICBM`.
- Um único H1. Foi incluída a localização no parágrafo da hero (desktop).
- Logo do rodapé passou a ser link para o início.

**Dados estruturados (JSON-LD)**
- `@graph` com WebSite, WebPage, ImageObject, Dentist (NAP, geo, areaServed, horário,
  contactPoint, sameAs com Instagram e ficha do Google, 5 serviços como MedicalProcedure),
  Person (responsável técnico) e FAQPage (4 perguntas; as 2 com `[PLACEHOLDER]` entram quando
  forem respondidas).
- Review/AggregateRating ficaram de fora de propósito: o Google não aceita avaliações que o
  próprio negócio publica sobre si (self-serving) em LocalBusiness, e isso pode gerar ação
  manual. As estrelas aparecem pela ficha do Google Business Profile.
- BreadcrumbList não se aplica: o site tem uma página só.

**Performance e acessibilidade**
- Foto da hero no celular: a entrada agora é só zoom, sem começar invisível. Com `opacity: 0`
  o Chrome não a contava como LCP. A foto também tem `loading="eager"` e
  `fetchPriority="high"`.
- Carrossel de avaliações: `role="group"` saiu do `<li>` (quebrava a semântica da lista).

**Analytics e conversão**
- Vercel Web Analytics (já ativo no projeto) e Speed Insights (Core Web Vitals reais de quem visita).
- GA4 pronto: carrega só se `NEXT_PUBLIC_GA_ID` existir na Vercel.
- Eventos de clique com a seção de origem: `clique_whatsapp`, `clique_instagram`,
  `clique_mapa`, `clique_avaliacoes_google`. No GA4, o WhatsApp é enviado como
  `generate_lead`. Marque esse evento como conversão em Administrador → Eventos.
- Os CTAs de WhatsApp já levam mensagem pré-preenchida por contexto (agendamento, tratamento,
  parceiro).

## Lighthouse

Medido localmente, mesma máquina e mesma build de produção, antes e depois.

| | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Celular, antes | 85–87 | 96 | 96* | 100 |
| Celular, depois | 84–85 | **100** | 96* | 100 |
| Desktop, antes | 99 | 96 | 96* | 100 |
| Desktop, depois | 99 | **100** | 96* | 100 |

\* Localmente os scripts da Vercel (`/_vercel/...`) dão 404 e geram erro no console. No domínio
real eles existem: o site no ar marcou 100 em Boas práticas.

- LCP real observado no celular: de 1,5 s para **0,57 s**. CLS: 0.
- O LCP simulado do Lighthouse no celular continua em cerca de 4,5 s. O motivo é o custo de
  executar o JavaScript (principalmente o Framer Motion, usado em 8 componentes), que o
  Lighthouse soma ao LCP na simulação de celular lento. Para passar de 90 no celular, o próximo
  passo é trocar as animações do Framer Motion por CSS + IntersectionObserver, com o mesmo
  visual.

## Checklist off-page (cliente)

- [ ] **Google Search Console:** adicionar a propriedade de domínio `argentoclinica.com.br`
  (verificação por registro TXT no DNS), enviar `https://www.argentoclinica.com.br/sitemap.xml`
  e pedir indexação da página inicial.
- [ ] **Google Business Profile:** colocar `https://www.argentoclinica.com.br` como site da ficha,
  conferir nome, endereço e telefone exatamente como no site, categoria principal "Dentista",
  categorias extras (implantodontia só com especialidade registrada), horário, fotos e
  serviços. Responder às avaliações.
- [ ] **Bing Webmaster Tools:** importar do Search Console (ou usar
  `NEXT_PUBLIC_BING_SITE_VERIFICATION`) e enviar o sitemap.
- [ ] **GA4 (opcional):** criar a propriedade, pôr o ID em `NEXT_PUBLIC_GA_ID` na Vercel, fazer um novo deploy
  e marcar `generate_lead` como conversão.
- [ ] **Vercel → Speed Insights:** ativar a coleta no projeto.
- [ ] **Instagram** (@clinica.argento e @drjoaocarlosargento): link do site na bio.
- [ ] **Citações / diretórios** com NAP idêntico: Apple Maps (Business Connect), Bing Places,
  Doctoralia, Facebook, Waze (via Google), páginas do edifício Giovanni Gronchi Offices Center
  se houver.
- [ ] **NAP consistente:** "Av. Giovanni Gronchi, 6195, 6º andar, conj. 615 – Vila Andrade,
  São Paulo – SP, 05724-003 · (11) 97784-9449" em todo lugar.
- [ ] Responder às duas perguntas do FAQ com `[PLACEHOLDER]` (convênios e formas de pagamento);
  elas entram automaticamente no schema FAQPage.
