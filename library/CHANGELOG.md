# Changelog — Biblioteca Criativa HyperFrames Studio Pro

Todas as incorporações e evoluções de componentes reutilizáveis da biblioteca criativa estão registradas aqui em ordem cronológica (além dos `CHANGELOG.md` individuais de cada componente).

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
