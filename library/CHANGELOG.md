# Changelog — Biblioteca Criativa HyperFrames Studio Pro

Todas as incorporações e evoluções de componentes reutilizáveis da biblioteca criativa estão registradas aqui em ordem cronológica (além dos `CHANGELOG.md` individuais de cada componente).

## [1.3.0] - 2026-12-08

### Aprovado — Promoção Oficial na Biblioteca Criativa

Todos os 9 novos componentes desenvolvidos a partir do estudo `DfhqrG1sd4M` foram promovidos de `validado` para **`aprovado`** com autorização explícita do usuário (`--approved-by-user`):

- `editorial-dot-bokeh-backdrop` (`0.3.2`)
- `editorial-viewfinder-hud` (`0.3.1`)
- `editorial-serif-blur-reveal` (`0.3.2`)
- `protruding-donut-callout` (`0.3.1`)
- `editorial-certificate-stamp` (`0.3.1`)
- `editorial-calendar-stack` (`0.3.1`)
- `mobile-search-profile-flow` (`0.3.1`)
- `thermal-drop-frost-gauge` (`0.3.2`)
- `split-talking-head-card` (`0.3.1`)

## [1.2.0] - 2026-12-08

### Aprimorado — Fidelidade Visual Máxima à Referência (`DfhqrG1sd4M`)

Refatoração completa do sistema tipográfico, ótico e de proporções nos 9 componentes novos (agora `v0.3.0` / `v0.3.1` em `validado`), após calibração direta com frames nativos `1620x1080` e comparação em `out4/`/`out5/`:

- **Tipografia OFL offline em `assets/fonts/` (`@font-face`):** pareamento `"Editorial Serif"` (`Fraunces` bold romano + `Lora` regular/itálico), `"Courier Prime"` tabular no HUD e `"Inter"` nos rótulos de UI/legendas, eliminando o peso excessivo da `Playfair Display` e `Outfit`.
- **`editorial-dot-bokeh-backdrop` (`v0.3.1`):** luminosidade editorial luminosa, grade de pontos mais fina (`26px`), orbes pré-desfocados em lente e partículas estrela/cruz em 3 planos de profundidade.
- **`editorial-viewfinder-hud` (`v0.3.0`):** cantoneiras `2px` (`48px`), `● REC` e timecode `Courier Prime` leves (`22px`) com contraste acessível (>5:1).
- **`editorial-serif-blur-reveal` (`v0.3.1`):** escala ampliada (`clamp(72px, 5.9vw, 108px)`) fiel ao cap-height `82px`, quebras explícitas por `\n`, ênfase progressiva na sublinha e bokeh em primeiro plano sobre a tinta.
- **`protruding-donut-callout` (`v0.3.0`):** diâmetro visual ampliado (`~480px`), sombra ambiente verde-petróleo na fatia saliente, rótulo reto e partículas satélite opticamente desfocadas (`feGaussianBlur`).
- **`editorial-certificate-stamp` (`v0.3.0`):** contorno duplo justo, assinatura orgânica espessa, `certificado`/`assinatura` em itálico editorial e botão `"Publicar"` em serifa bold tracejada.
- **`editorial-calendar-stack` (`v0.3.0`):** divisão automática romano + itálico no título (`Agenda lotada`), ritmo acelerado na grade 5×7 e pílula inclinada `até 2028` com aura branca + confete.
- **`mobile-search-profile-flow` (`v0.3.0`):** máquina de 3 estados sincronizada populando integralmente os 9 cards do grid 3×3 até `3.55s` com acabamento gradiente suave.
- **`thermal-drop-frost-gauge` (`v0.3.1`):** cartão em branco puro (`4.5px` de contorno) com névoa fria progressiva, retenção térmica até `2.45s` antes da queda para cinza gelo e flocos ramificados com desfoque ótico em 3 planos.
- **`split-talking-head-card` (`v0.3.0`):** correção de `box-sizing: border-box` mantendo o cartão branco arredondado com respiro nas 4 bordas, anel de scanner amplo, selo inferior opcional oculto por padrão e legenda branca contornada.

## [1.1.0] - 2026-12-08

### Adicionado — Estudo de Engenharia Reversa Audiovisual (Ref. Instagram `DfhqrG1sd4M`)

9 novos componentes modulares, parametrizáveis e 100% livres de mídias/marcas da referência, promovidos ao estado `validado` (`v0.2.1` / `v0.2.2`) após verificação em harness isolado (`hyperframes lint`, `hyperframes check`, `hyperframes snapshot`), comparação visual lado a lado (`--against ref.mp4`) e remoção de `data-width`/`data-height` fixos nos `<template>` raiz para herança fiel das dimensões do contêiner hospedeiro:

1. **`editorial-dot-bokeh-backdrop`** (`efeitos-visuais`, `v0.2.2`) — Fundo radial em Canvas 2D responsivo ao contêiner com grade micro dot-matrix, círculos bokeh multi-profundidade determinísticos (`mulberry32`) e estrelas 4-pontas.
2. **`editorial-viewfinder-hud`** (`composicao-digital`, `v0.2.1`) — HUD editorial minimalista (cantoneiras L, `● REC` pulsante e timecode tabular `HH:MM:SS:FF` sincronizado).
3. **`editorial-serif-blur-reveal`** (`tipografia-cinetica`, `v0.2.2`) — Manchete tipográfica mista (serifa bold + itálico de destaque + sublinha) com revelação por palavra mascarada e motion blur direcional vertical via SVG `<feGaussianBlur>`.
4. **`protruding-donut-callout`** (`infograficos`, `v0.2.2`) — Gráfico donut editorial com fatia saliente de raio expandido e sombra projetada, contador circular interno, arco tracejado curvo e sparkles.
5. **`editorial-certificate-stamp`** (`motion-design-2d`, `v0.2.2`) — Documento inclinado com entrada vertical blurred, assinatura SVG por `stroke-dashoffset`, carimbo circular com overshoot (`back.out`) e botão tracejado acionado por cursor.
6. **`editorial-calendar-stack`** (`motion-design-2d`, `v0.2.1`) — Calendário com leque de folhas empilhadas, preenchimento sequencial da grade 5×7, pílula inclinada com overshoot e burst determinístico de partículas quadradas.
7. **`mobile-search-profile-flow`** (`composicao-digital`, `v0.2.2`) — Fluxo UI mobile de 3 estados determinísticos: botão de ação clicado, busca com digitação caractere a caractere, seleção em dropdown e grade 3×3 animada.
8. **`thermal-drop-frost-gauge`** (`infograficos`, `v0.2.2`) — Termômetro vetorial com queda de coluna e transição cromática quente-para-frio, teia SVG progressiva e flocos cristalinos determinísticos.
9. **`split-talking-head-card`** (`estilos-editoriais`, `v0.2.2`) — Arquitetura de tela dividida A-roll + painel editorial flutuante arredondado à direita + legenda limpa flutuante de alto contraste.

### Mantido Sem Modificações

- Todos os 7 componentes originais do catálogo (`kinetic-lockup-wipe`, `iris-aperture-mask`, `orbital-webgl-sculpture`, `radial-telemetry-dial`, `constellation-particle-field`, `diagonal-clip-transition`, `glsl-aurora-shader`) preservados integralmente.

## [1.0.0] - 2026-12-08

- Estrutura inicial da Biblioteca Criativa Permanente em 18 categorias oficiais, índice `CATALOG.json` e 7 componentes base.
