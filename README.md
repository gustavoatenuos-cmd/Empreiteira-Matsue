# Empreiteira Matsue — site institucional

Site de conversão para a **Empreiteira Matsue**, especializada na identificação e localização de vazamentos em piscinas.
Argumento central: **"Se não encontrarmos o vazamento, você não paga."**

## Tecnologias

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS 4
- Lucide React (ícones de interface) + ícones e ilustrações SVG próprios
- Fontes Manrope (títulos) e Inter (textos) auto-hospedadas via `@fontsource-variable` + `next/font/local`
- Vitest (testes de cálculo, validação, WhatsApp e eventos)
- Sem banco de dados: calculadora e pré-diagnóstico rodam no navegador

As animações são feitas em CSS (transform/opacity, com `prefers-reduced-motion`). A biblioteca Motion foi avaliada e
deixada de fora porque nenhuma animação precisava dela, o que reduz o JavaScript enviado ao celular.

## Executar localmente

```bash
npm install
cp .env.example .env.local   # preencha o que já estiver disponível
npm run dev                  # http://localhost:3000
```

Outros comandos:

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm run test        # testes automatizados
npm run build       # build de produção
npm run check       # tudo acima, em sequência
```

Em desenvolvimento, um selo no canto inferior esquerdo lista as configurações pendentes (WhatsApp, logotipo, domínio).
As seções sem conteúdo real (serviços realizados e avaliações) mostram instruções só em desenvolvimento e ficam ocultas em produção.

## Estrutura

```
src/
  app/                  rotas, layout, metadados, sitemap, robots, imagem Open Graph
    politica-de-privacidade/  termos-de-uso/  atendimento/[cidade]/ (SEO regional)
  components/
    layout/             TopBar, Header, MobileMenu, Footer, LegalPage
    sections/           Hero, Benefits, Symptoms, WaterCalculator, InteractivePool, Process,
                        Guarantee, Portfolio, About, Testimonials, ServiceAreas, FAQ, FinalCTA
    interactive/        PoolScene/PoolOverlay/PoolExplorer (piscina em corte), WaterLevel,
                        DiagnosticModal (pré-diagnóstico), Lightbox
    ui/                 Button, WhatsAppButton, ConsentBanner, TrackingScripts, ConversionDock…
  config/               company.ts (dados da empresa), analytics.ts, navigation.ts, site.ts
  data/                 faq, symptoms, poolPoints, portfolio, testimonials, regions
  lib/                  whatsapp, calculator, validation, analytics, attribution, consent, format
tests/                  testes Vitest
scripts/                geração da textura de água e das fontes da imagem Open Graph
```

## Alterar os dados da empresa

Tudo fica em `src/config/company.ts`. Preencha **somente informações confirmadas** — campos vazios não aparecem no site,
no rodapé nem nos dados estruturados:

- `phone`, `email`, `instagram` (sem @), `cnpj`, `address`, `businessHours`
- `city`, `state`, `serviceAreas` (lista de cidades), `coverageDescription`, `mapEmbedUrl` (link "Incorporar um mapa" do Google Maps)
- `commercialConditions`: condições de deslocamento, região e visita (aparece no Compromisso Matsue e no FAQ)
- `experienceYears`, `completedServices`, `googleRating`, `googleReviewCount`: indicadores da seção "Sobre" (só aparecem se preenchidos)
- `googleBusinessUrl`: ativa o botão "Ver avaliações no Google"

O schema `LocalBusiness` só é publicado quando houver cidade, estado e algum contato real; até lá, o site usa `Organization` + `Service`.

## Logotipo e fotografias

O logotipo foi recriado em vetor a partir da arte do cliente (sem a marca d'água da imagem de referência).
Os textos estão convertidos em curvas (fonte Montserrat), então não dependem de fontes instaladas.

| Arquivo em `public/brand/` | Uso |
| --- | --- |
| `logo-matsue-horizontal.svg` / `-white.svg` | Cabeçalho do site (fundo claro / escuro) |
| `logo-matsue.svg` / `logo-matsue-white.svg` | Logo completo (símbolo acima do nome): rodapé, materiais |
| `logo-matsue.png`, `logo-matsue-white.png`, `logo-matsue-horizontal.png` | Redes sociais, Google, WhatsApp, dados estruturados |
| `simbolo-matsue.svg` | Somente o símbolo |
| `favicon.svg`, `icon-192.png`, `apple-touch-icon.png` e `src/app/favicon.ico` | Ícone da aba do navegador, celular e Google |

Para alterar o desenho, edite `scripts/build-logo.py` e rode o script; depois gere os PNG/ICO com
`scripts/export-brand-png.py`. O componente `src/components/ui/Logo.tsx` escolhe a versão certa para cada fundo.

| Foto opcional | Uso |
| --- | --- |
| `public/images/hero.webp` | Foto real de piscina ou inspeção para o hero |
| `public/images/equipe.webp` | Foto do proprietário ou da equipe para a seção Sobre |

Basta colocar o arquivo com esse nome: o site detecta e usa automaticamente (proporções lidas do próprio arquivo).

Serviços realizados: cadastre fotos/vídeos reais em `src/data/portfolio.ts` (arquivos em `public/images/servicos` e `public/videos`).
Avaliações: copie avaliações reais do Google em `src/data/testimonials.ts`. Nunca use imagens de banco ou depoimentos inventados.

## Configurar o WhatsApp

O número comercial **(43) 99870-0677** está em `src/config/company.ts` (`COMMERCIAL_NUMBER`), usado para WhatsApp e telefone.
Para trocar, altere essa constante (DDI + DDD + número, só dígitos). A variável `NEXT_PUBLIC_WHATSAPP_NUMBER`, se definida,
substitui o número do WhatsApp (útil para testes).
Todos os links são gerados por `src/lib/whatsapp.ts` (`https://wa.me/NUMERO?text=MENSAGEM`, com `encodeURIComponent`).
Cada origem tem sua mensagem (hero, sintomas, compromisso, calculadora com o resultado real, pré-diagnóstico com todas as respostas,
botão flutuante etc.). Sem número configurado, os botões não abrem conversas com números fictícios.

## Rastreamento (GTM, GA4, Google Ads, Meta Pixel)

Os scripts só carregam **depois do consentimento** do visitante (aviso de cookies com aceitar, recusar e personalizar).
O aviso aparece apenas quando há algum identificador configurado.

**Google Tag Manager (recomendado):** defina `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX`. Dentro do GTM:

1. Crie gatilhos do tipo *Evento personalizado* com os nomes abaixo.
2. Use as variáveis da camada de dados `event_section`, `event_button`, `page_path`, `event_time`, `utm_*`.
3. Configure GA4, Google Ads e Meta Pixel dentro do GTM (deixe os IDs diretos em branco para não duplicar).
4. O site envia Consent Mode v2 (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`).

**Sem GTM:** `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID` e `NEXT_PUBLIC_META_PIXEL_ID` carregam as tags direto.
O Meta Pixel recebe `PageView` e `Contact` (clique de contato) — nunca `Lead` ou `Purchase`.

Eventos enviados ao `dataLayer`:

| Evento | Quando |
| --- | --- |
| `page_view` | carregamento da página |
| `whatsapp_click` | qualquer clique de WhatsApp (com `event_section`) |
| `hero_whatsapp_click`, `calculator_whatsapp_click`, `diagnostic_whatsapp_click` | clique de WhatsApp nessas origens (além do genérico) |
| `calculator_start`, `calculator_complete` | primeira interação e resultado válido do simulador |
| `pool_interaction` | ponto da piscina interativa selecionado (`point`) |
| `diagnostic_start`, `diagnostic_step`, `diagnostic_complete` | pré-diagnóstico |
| `faq_open` | pergunta aberta |
| `contact_click` | telefone, e-mail ou Instagram no rodapé |
| `scroll_50`, `scroll_90` | profundidade de rolagem |

Boas práticas já aplicadas: eventos duplicados em sequência são descartados; nenhum dado pessoal vai para analytics;
`gclid`/`fbclid` ficam guardados apenas no navegador (`sessionStorage`, chave `matsue-attribution-v1`) para uma futura
integração com CRM/n8n. **Clique no WhatsApp é intenção de contato**, não venda nem lead validado: marque como conversão
principal apenas `whatsapp_click` (ou só os específicos, nunca os dois) e registre conversões confirmadas pelo CRM separadamente.

## SEO

Title, description, canonical, Open Graph, Twitter Card, `sitemap.xml`, `robots.txt`, um único H1, JSON-LD com
`WebSite`, `Organization`/`LocalBusiness`, `Service` e `FAQPage` (sem avaliações). Defina `NEXT_PUBLIC_SITE_URL`
com o domínio oficial.

Páginas regionais (`/atendimento/[cidade]`): cadastre em `src/data/regions.ts` apenas cidades atendidas com texto próprio
(mínimo de 120 caracteres na introdução). Sem cadastro, nenhuma página regional é publicada.

## Publicar na Vercel

1. Em vercel.com, *Add New → Project* e importe este repositório (framework detectado: Next.js).
2. Em *Environment Variables*, cadastre as variáveis do `.env.example` (no mínimo `NEXT_PUBLIC_SITE_URL`).
3. Faça o deploy e conecte o domínio em *Settings → Domains*.

As variáveis `NEXT_PUBLIC_*` são lidas no build: depois de alterá-las, faça um novo deploy.

## Documentos legais

`/politica-de-privacidade` e `/termos-de-uso` foram redigidos de forma conservadora com base na LGPD e no CDC.
Recomenda-se revisão jurídica antes da publicação.
