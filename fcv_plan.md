# 📄 plan.md — MVP da Escola **E.E.I. Família Cata‑vento** (Astro + Tailwind + React)

## 🎯 Objetivo
Construir **do zero** a landing institucional da escola usando **Astro + TailwindCSS + React**, com **todos os componentes em React** e **renderizados no servidor quando possível** (para **SEO máximo**). O site deve ser **100% responsivo**: no **desktop** a navegação é uma **Navbar** aparente; no **mobile**, a navbar vira **Sidebar/Drawer** oculta. Referência visual: _moorlands-school.co.uk_.

---

## ⚙️ Stack & bibliotecas
- **Astro** (v4+) como meta‑framework → SSG por padrão, **SSR de React no build** (HTML completo para SEO) + hidratação controlada (`client:*`).
- **@astrojs/react** → integração oficial React.
- **TailwindCSS** (v3+) → utilitários CSS, responsividade, dark mode.
- **UI/Headless**:
  - **Radix UI** (acessibilidade e primitives: Dialog/Drawer/NavigationMenu/Accordion)
  - **Headless UI** (opcional) – menus/combobox/transition
  - **clsx** + **tailwind-merge** para composição de classes
- **Animações**: **Framer Motion** (entrada de seções, micro‑interações discretas)
- **Carrossel**: **Embla Carousel (React)** – leve e acessível
- **Ícones**: **Lucide React**
- **Imagens**: usar `<picture>` responsivo nas React components **ou** imagens otimizadas via `astro:assets` no layout `.astro` (sem perder o requisito: _todos os componentes em React_; o **layout** pode ser `.astro`).
- **Formulário**: **Formspree** ou **Getform** (sem backend). ReCAPTCHA v3 opcional.
- **SEO**: `astro-seo` (ou util local), **sitemap** (`@astrojs/sitemap`), **robots.txt**, **schema.org JSON‑LD** (Organization/School/LocalBusiness), **OpenGraph/Twitter**.
- **Fonte**: Google Fonts (Poppins/Nunito para títulos; Open Sans/Lato para corpo) com `display=swap`.
- **Acessibilidade**: atributos ARIA, foco visível, contraste AA, navegação por teclado.

> Nota sobre SSR/SEO: componentes React renderizam **no server durante o build** (HTML estático completo). Para interatividade, use `client:idle`/`client:visible`. Evite `client:only` para conteúdo indexável.

---

## 🧱 Estrutura de pastas
```
├─ src/
│  ├─ components/        # TODOS os componentes em React (tsx)
│  │  ├─ ui/             # Botões, Inputs, Dialog, Drawer, etc. (Radix + Tailwind)
│  │  ├─ layout/         # Navbar, SidebarMobile, Footer, Section, Container
│  │  ├─ home/           # Seções da Home (Hero, Features, TurmasTeaser, GalleryTeaser, CTA)
│  │  ├─ turmas/         # Cards e listas de turmas
│  │  ├─ sobre/          # Blocos institucionais/equipe
│  │  └─ contato/        # Formulário, Mapa
│  ├─ layouts/
│  │  └─ BaseLayout.astro  # Layout raiz (.astro) injeta <head>, fontes, SEO, scripts
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ turmas.astro
│  │  ├─ sobre.astro
│  │  └─ contato.astro
│  ├─ data/              # Conteúdo estático em JSON/TS (textos, endereços, horários)
│  ├─ lib/               # utils de SEO, schema, analytics, helpers
│  ├─ styles/
│  │  └─ globals.css
│  └─ assets/            # logos, imagens base
├─ public/               # favicons, manifest, imagens estáticas grandes
├─ astro.config.mjs
├─ tailwind.config.ts
└─ package.json
```

---

## 🚀 Inicialização (comandos)
```bash
npm create astro@latest escola-catavento
cd escola-catavento
npx astro add react
npx astro add tailwind
npx astro add sitemap
npm i framer-motion embla-carousel-react radix-ui react-aria @radix-ui/react-icons lucide-react clsx tailwind-merge
```

---

## 🧩 Componentes (React) – todos SSR por padrão
> Hidratar **apenas** onde necessário com `client:visible` ou `client:idle`.

### Layout & Navegação
- `Navbar.tsx` (desktop): logo, menu primário (Sobre, Turmas, Galeria, Contato), CTA “Agendar visita”. _Sticky_.
- `SidebarMobile.tsx` (mobile): Drawer/Sheet (Radix) com mesmos links; abre via botão hamburger na Navbar mínima. Foco gerenciado + trap, fechar por ESC/overlay.
- `Footer.tsx`: endereço, contatos, links rápidos, créditos, anos de atuação.
- `Section.tsx` + `Container.tsx`: wrappers com paddings e largura máxima.

### Home
- `Hero.tsx`: headline, subtexto, CTA WhatsApp, imagem grande (picture srcset). Micro‑animação com Framer Motion (entrada suave). **SSR + `client:idle` (opcional para animações)**.
- `SocialProof.tsx`: selos/“30 anos”, depoimentos curtos ou logos.
- `TurmasTeaser.tsx`: 5–6 cards (Berçário I/II, Mini‑Maternal, Maternal, Infantil I/II/III) com link para página Turmas.
- `GalleryTeaser.tsx`: grade de 6 imagens (lazy), link “Ver Galeria”.
- `CTA.tsx`: bloco final com telefone/WhatsApp e horários para visita.

### Turmas
- `TurmasList.tsx`: lista de blocos com ícone/ilustração, descrição curta, idade faixa etária.
- `TurmaCard.tsx`: card reutilizável.

### Sobre / Proposta Pedagógica
- `SobreIntro.tsx`: texto institucional (sociointeracionismo, BNCC, papel do professor).
- `DestaquesPedagogicos.tsx`: grid de pilares (segurança, afeto, mediação etc.).
- `EquipeGrid.tsx`: 3–6 perfis (foto, nome, cargo). Fotos placeholder inicialmente.

### Galeria
- `Carousel.tsx`: **Embla Carousel**; setas e rolagem por teclado; imagens com `alt` descritivo.
- `GalleryGrid.tsx`: 12+ imagens com lightbox simples (Dialog Radix) – hidratar `client:visible`.

### Contato
- `ContatoForm.tsx`: nome, e‑mail, telefone, idade da criança, mensagem; validação acessível; integração **Formspree/Getform**; toast de sucesso/erro.
- `Mapa.tsx`: iframe Google Maps com `title` + `loading="lazy"`.

### UI (primitives)
- `Button.tsx`, `Input.tsx`, `Textarea.tsx`, `Label.tsx`, `Drawer.tsx`, `Dialog.tsx`, `Accordion.tsx`, `Badge.tsx` (baseado em Radix + Tailwind), estados de foco/erro.

---

## 🧠 SEO & Conteúdo
- **Meta tags por página** (title/description canônicas, OG/Twitter). Util lib `lib/seo.ts`.
- **Schema.org JSON‑LD** (School/LocalBusiness): nome, endereço, telefone, horário, geo opcional.
- **Sitemap** automático e `robots.txt` permissivo.
- **Copy escaneável** (headings h1–h3, listas, parágrafos curtos).
- **URLs curtas**: `/`, `/sobre`, `/turmas`, `/galeria`, `/contato`.

Exemplo de JSON‑LD (injetado no `BaseLayout.astro`):
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "School",
  "name": "E.E.I. Família Cata-vento",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Parque Universitário de Viracopos",
    "addressLocality": "Campinas",
    "addressRegion": "SP",
    "addressCountry": "BR"
  },
  "telephone": "+55-XX-XXXX-XXXX"
}
</script>
```

---

## ♿ Acessibilidade
- Contraste mínimo **WCAG AA**; foco visível consistente.
- Navegação por **teclado** (Drawer, Dialog, Carrossel com setas e rolagem); aria‑labels/roles.
- `prefers-reduced-motion`: reduzir animações no Framer Motion.

---

## 🖼️ Identidade visual
- **Cores claras e infantis** da marca (vermelho/verde/amarelo/azul) sobre **fundo branco/cinza very‑light**.
- Tipografia: **Poppins/Nunito** (títulos) e **Open Sans/Lato** (texto).
- Componentes com cantos suaves, sombras leves, ilustrações amigáveis.

---

## 🔐 Privacidade & Analytics
- **Cookie banner** (se usar analytics/perfis) minimalista.
- **Plausible** ou **Fathom** (alternativas ao GA, sem cookies) – opcional.

---

## 🗂️ Conteúdo e dados
- Centralizar textos/links em `src/data/` (JSON/TS) para fácil edição.
- Imagens: usar placeholders inicialmente (Unsplash/Placehold) e depois trocar por fotos reais.

---

## 🧪 Qualidade & Performance
- **Lighthouse 95+** (Performance, Acessibilidade, Best Practices, SEO).
- **Imagens responsivas** (srcset), `loading="lazy"`, `decoding="async"`.
- Import dinâmico somente onde necessário; evitar grandes bundles JS.

---

## 🧭 Rotas & Páginas
1. **Home**
   - Hero (logo, headline, subtexto, CTA WhatsApp)
   - Sobre teaser (proposta pedagógica + link)
   - Turmas teaser (cards/link)
   - Galeria teaser (grid 6)
   - Contato rápido (tel/e‑mail/CTA)
   - WhatsApp flutuante

2. **Turmas**
   - Blocos: Berçário I/II, Mini‑Maternal, Maternal, Infantil I/II/III

3. **Sobre / Proposta Pedagógica**
   - Tradição (30 anos), Sociointeracionismo, BNCC, Professor mediador
   - Equipe (cards)

4. **Galeria**
   - Grid 12+ + Lightbox / Carrossel

5. **Contato**
   - Formulário + Endereço + Mapa + CTA WhatsApp

---

## 🧭 Navbar → Sidebar (responsividade)
- **Desktop**: `Navbar.tsx` fixa no topo (logo à esquerda, navegação central, CTA à direita).
- **Tablet/Mobile**: reduzir Navbar a logo + botão **Hamburger**; abrir `SidebarMobile.tsx` (Drawer Radix) com navegação empilhada, botão fechar e foco preso. Ações: "Agendar visita" e WhatsApp fixos.

---

## 🧰 Snippets essenciais

### `BaseLayout.astro` (Layout global com head/SEO)
```astro
---
import React from 'react';
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { SEO } from "../lib/seo";
const { title = "E.E.I. Família Cata-vento", description = "Educação infantil com acolhimento, segurança e afeto." } = Astro.props;
---
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <SEO title={title} description={description} />
  </head>
  <body class="min-h-dvh bg-white text-slate-900">
    <Navbar client:idle />
    <slot />
    <Footer />
  </body>
</html>
```

### `pages/index.astro`
```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import Hero from "../components/home/Hero";
import SocialProof from "../components/home/SocialProof";
import TurmasTeaser from "../components/home/TurmasTeaser";
import GalleryTeaser from "../components/home/GalleryTeaser";
import CTA from "../components/home/CTA";
---
<BaseLayout>
  <Hero client:idle />
  <SocialProof />
  <TurmasTeaser />
  <GalleryTeaser client:visible />
  <CTA />
</BaseLayout>
```

---

## 📦 Deploy (CapRover / estático)
1. `npm run build` → gera `dist/`.
2. Subir como **Static Site** no CapRover (ou Nginx estático). Ativar Brotli/Gzip via Cloudflare.
3. HTTPS e HTTP/2/3. Cache de imagens estáticas com long TTL.

---

## ✅ Checklist de entrega
- [ ] Páginas: Home, Turmas, Sobre, Galeria, Contato
- [ ] Navbar desktop + Sidebar mobile (Drawer) acessíveis
- [ ] Formulário (Formspree/Getform) funcionando + validação
- [ ] Carrossel Embla e Lightbox (Dialog Radix)
- [ ] SEO completo (title/description, OG, Twitter, `sitemap.xml`, `robots.txt`, JSON‑LD)
- [ ] Responsividade (mobile‑first), Lighthouse ≥ 95
- [ ] Conteúdo em `src/data/` para fácil edição
- [ ] Deploy estático no CapRover (manual pelo usuário)

---

## 🔭 Roadmap (futuro)
- Integração com Instagram/Facebook (galeria)
- Área de notícias/eventos (SSG por Markdown/collections do Astro)
- Multi‑idioma (i18n) se necessário
- Formulário com upload (Radix + Uppy + Getform)

```
