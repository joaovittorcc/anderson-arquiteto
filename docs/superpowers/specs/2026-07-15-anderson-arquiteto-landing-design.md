# Landing Page — Anderson Júnio Arquiteto e Urbanista

## Contexto
Landing page / portfólio de alto padrão para Anderson Júnio (CAU A155554-5, Anápolis-GO), substituindo o Microsoft Forms atual por captação via WhatsApp direto. Fonte de dados: portfólio PDF do cliente (`PORTIFOLIO ANDERSON JUNIO 2025.pdf`) e perfil Instagram (@andersonjunio_arq).

## Stack
- Vite + React (JS, sem TS) + Tailwind CSS
- Sem backend — form envia via link `wa.me` com mensagem pré-formatada
- Sem roteamento — single page, scroll com âncoras

## Estrutura de arquivos
```
src/
  components/Header.jsx
  components/Hero.jsx
  components/About.jsx
  components/ProjectShowcase.jsx
  components/BriefingForm.jsx
  components/Footer.jsx
  data/projects.js
  assets/images/*.jpeg  (extraídas do PDF via PyMuPDF)
  App.jsx, main.jsx, index.css
tailwind.config.js
```

## Paleta / Tipografia
- Fundo: `#F9F6F0` (off-white/areia)
- Destaque/CTA: `#C2A383` (cobre claro) / `#5A4A3A` (terroso escuro)
- Texto: `#2C2C2C` (grafite)
- Títulos: Playfair Display (Google Fonts) — Corpo: Inter

## Seções
1. **Header** — fixo, transparente no topo → sólido no scroll. Logo "ANDERSON JÚNIO / Arquitetura e Urbanismo". Nav (Sobre, Projetos, Contato). CTA "Fazer Simulação" → scroll até `#briefing`.
2. **Hero** — imagem de fundo `page7_img0.jpeg` (fachada Casa R&A, 680m², Goiânia) com overlay escuro gradiente. Headline "Arquitetura feita para valorizar o seu lar." Sub-texto curto. CTAs: "Ver Projetos" (scroll) / "Solicitar Projeto" (scroll to form).
3. **O Conceito (Sobre)** — texto adaptado do PDF: 10+ anos de experiência, graduação UniEVANGÉLICA, foco em conforto/bom gosto, psicologia do lar (calma, paz, sofisticação).
4. **Showcase de Projetos** — grid assimétrico (CSS grid, 1 card grande + cards menores). Card destaque: Projeto Residencial Goiânia (244.10m²) com fotos `page4_img0.jpeg`/`page4_img1.jpeg`, texto sobre jardim central com chafariz, painel ripado ocultando hall íntimo, cinza laqueado. Cards secundários: Casa R&A (680m², Goiânia — `page7`), Casa M&L (250m², Anápolis — `page6`), Posto Castelo Branco (comercial — `page9`). Hover: zoom suave + overlay com nome/m²/cidade.
5. **Briefing Multi-step** — 3 passos com barra de progresso:
   - Passo 1: tipo de projeto (Residencial / Comercial / Interiores / Reforma)
   - Passo 2: status (Tenho o lote / Reforma em imóvel existente / Buscando terreno ainda)
   - Passo 3: nome + WhatsApp do lead
   - Ao concluir: monta mensagem formatada com as respostas e abre `https://wa.me/5562994660696?text=...` em nova aba. Validação simples (campos obrigatórios, WhatsApp com formato básico).
6. **Footer** — institucional, link Instagram @andersonjunio_arq, endereço Anápolis-GO, CAU A155554-5, nota "Desenvolvido por Evodev Studio".

## Assets de imagem
Extraídos do PDF via PyMuPDF (`extracted_images/`), resolução 1276×748+:
- `page4_img0/1` — fachada + jardim central/chafariz (projeto destaque Goiânia)
- `page6_img0` — Casa M&L Anápolis
- `page7_img0` — Casa R&A Goiânia (hero)
- `page9_img0/1` — Posto Castelo Branco

## Responsividade
Mobile-first Tailwind (`sm/md/lg/xl`). Grid assimétrico do showcase colapsa para 1 coluna em mobile. Header vira menu hambúrguer abaixo de `md`.

## Testes / Verificação
- `npm run dev`, abrir no browser pane
- Testar scroll, hover nos cards, responsividade mobile/desktop
- Preencher os 3 passos do form e confirmar link `wa.me` monta corretamente com mensagem certa
