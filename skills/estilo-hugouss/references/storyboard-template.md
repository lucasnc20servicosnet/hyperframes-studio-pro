# Modelo de Roteiro e Decupagem — Estilo HugoUSS

Estrutura recomendada para vídeos curtos (~`30s` a `45s`) seguindo o arco narrativo da referência:

| Bloco | Janela sugerida | Camadas / Componentes | Objetivo narrativo |
| --- | --- | --- | --- |
| **1. Gancho Split** | `0.00s – 4.00s` | `split-talking-head-card` (`cardBadge: ""`) | Apresenta o personagem/situação com painel lateral branco vivo e legenda no peito |
| **2. Prova Rápida (Opcional)** | `4.00s – 7.50s` | `editorial-calendar-stack` (ou A-roll pleno) | Escala visual imediata (calendário saturando + carimbo `até 2028`) |
| **3. Tese + Dado (Subcena A)** | `7.75s – 11.45s` | `editorial-dot-bokeh-backdrop` + `editorial-serif-blur-reveal` + `protruding-donut-callout` + `editorial-viewfinder-hud` | Confronta uma percepção com número de destaque (`35%`) |
| **4. Virada / Crítica (Subcena B)** | `11.45s – 14.35s` | Mesmas camadas base + `editorial-serif-blur-reveal` + `editorial-certificate-stamp` | Ironiza ou valida uma objeção com certificado + carimbo + clique em CTA |
| **5. Ponte Humana** | `14.35s – 19.85s` | A-roll em tela cheia (ou legenda limpa) | Humaniza a virada antes do exemplo prático |
| **6. Simulação Social (Subcena C)** | `19.85s – 25.30s` | `editorial-dot-bokeh-backdrop` + `editorial-serif-blur-reveal` + `mobile-search-profile-flow` + `editorial-viewfinder-hud` | Demonstra o comportamento real do público/cliente (`ligar -> buscar -> perfil`) |
| **7. Consequência (Subcena D)** | `25.30s – 30.50s` | `editorial-dot-bokeh-backdrop` + `editorial-serif-blur-reveal` + `thermal-drop-frost-gauge` + `editorial-viewfinder-hud` | Mostra esfriamento / perda de tração com teia, queda no termômetro e gelo |
| **8. Fechamento / CTA** | `30.50s – fim` | A-roll em tela cheia | Chamada direta e pessoal para ação |

## Dicas de Adaptação para `9:16` (`1080x1920`)

- Em Reels/TikTok/Shorts verticais, mantenha títulos e gráficos dentro da área segura universal (`y: 288–1248 px` e `x: 120–780 px` na porção inferior devido à barra lateral direita de ícones), posicionando `editorial-serif-blur-reveal` em `top: 300px; height: 290px` (`align: "center"`) e o bloco visual em `top: 570px; height: 670px`.
- No `editorial-serif-blur-reveal`, mantenha o título com no máximo `2–3` palavras por linha e use `\n` explícito em `headlineLead` para preservar equilíbrio visual.
