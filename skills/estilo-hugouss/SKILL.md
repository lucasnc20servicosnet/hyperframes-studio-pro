---
name: estilo-hugouss
description: >-
  Estilo visual editorial "HugoUSS" (derivado do estudo DfhqrG1sd4M), exclusivo para
  HyperFrames no Antigravity Studio. Combina A-roll dividido com cartão branco
  arredondado, fundo de papel pontilhado com bokeh ótico em profundidade, HUD de
  viewfinder leve, manchetes serifadas mista (romano encorpado + itálico) com
  blur direcional vertical e infográficos táteis (donut saliente, certificado com
  carimbo, calendário em leque, busca mobile 3×3 e termômetro congelado). Ative
  quando o usuário pedir "estilo hugouss", "estilo-hugouss", "estilo DfhqrG1sd4M"
  ou o pacote editorial paper-bokeh aprovado na biblioteca privada.
---

# Estilo HugoUSS (`estilo-hugouss`)

Aplica de forma imediata e parametrizável a linguagem visual, editorial e de motion design **HugoUSS** (extraída da referência `DfhqrG1sd4M`) utilizando exclusivamente o **HyperFrames** e os **9 componentes aprovados** em `library/`.

> **Regras herdadas:** Siga integralmente as regras de [`hyperframes-studio-pro`](../hyperframes-studio-pro/SKILL.md) e leia `/hyperframes` antes de customizar timelines. Proibido usar Adobe Premiere/After Effects, APIs pagas ou mídias/rostos da referência original.

---

## Os 9 Componentes Aprovados do Estilo

Todos estão no estado `aprovado` no [`CATALOG.json`](../../library/CATALOG.json) (`v1.3.0`) e podem ser consultados via:

```bash
node library/scripts/search-library.mjs --query "DfhqrG1sd4M" --status aprovado --json
```

| Camada / Papel | ID na Biblioteca | Categoria |
| --- | --- | --- |
| Atmosfera de papel + grade + bokeh ótico | `editorial-dot-bokeh-backdrop` | `efeitos-visuais` |
| Cantoneiras 2px + `REC` + timecode tabular | `editorial-viewfinder-hud` | `composicao-digital` |
| Manchete serifa mista + blur direcional vertical | `editorial-serif-blur-reveal` | `tipografia-cinetica` |
| A-roll split + cartão flutuante + legenda limpa | `split-talking-head-card` | `estilos-editoriais` |
| Donut 35% com fatia saliente e arco tracejado | `protruding-donut-callout` | `infograficos` |
| Certificado inclinado + assinatura + carimbo + clique | `editorial-certificate-stamp` | `motion-design-2d` |
| Calendário em leque 5×7 + pílula + confete | `editorial-calendar-stack` | `motion-design-2d` |
| Fluxo mobile ligação -> busca -> grade 3×3 | `mobile-search-profile-flow` | `composicao-digital` |
| Termômetro quente->fria + teia + flocos desfocados | `thermal-drop-frost-gauge` | `infograficos` |

---

## Como Montar um Novo Projeto Rapidamente

Use o gerador oficial do estilo para criar a estrutura completa com fontes OFL offline (`Fraunces`, `Lora`, `Courier Prime`), vendor `gsap` e os 9 subcomponentes já conectados:

```bash
node skills/estilo-hugouss/scripts/scaffold-hugouss.mjs --out projects/meu-video-hugouss --format 3:2
```

Opções suportadas em `--format`:
- `3:2` (`1620x1080`, formato nativo da referência)
- `16:9` (`1920x1080`, widescreen padrão)
- `9:16` (`1080x1920`, vertical adaptado com manchete superior e gráfico inferior)

Em seguida, edite textos, tempos (`data-start` / `data-duration`), variáveis (`data-variable-values`) e áudio/A-roll em `index.html`, respeitando a gramática em `references/style-grammar.md` e o mapa de cenas em `references/storyboard-template.md`.

---

## Regras Visuais Inegociáveis do Estilo

1. **Paleta fixa (papel editorial tátil):** fundo `#fbfafa` -> `#eff1f1`, tinta `#181a1a`, acento verde-petróleo `#1a3635`, anel neutro `#efedec`, secundário `#626a69` (sempre garantindo contraste WCAG >= `4.5:1`).
2. **Tipografia mista:** manchetes sempre combinam **romano encorpado** (`Fraunces` bold `700`) para a tese com **itálico caligráfico** (`Lora` italic) verde-petróleo/escuro para a palavra de virada; use `\n` em `headlineLead` para quebras intencionais em 2 linhas.
3. **Empilhamento obrigatório nas cenas gráficas (`z-index`):**
   - `z-index: 1`: `editorial-dot-bokeh-backdrop` (tela cheia)
   - `z-index: 3`: `editorial-serif-blur-reveal` (coluna esquerda ~`51%`) + componente gráfico (coluna direita ~`55%`)
   - `z-index: 4`: `editorial-viewfinder-hud` (tela cheia)
4. **Alternância de ritmo (~95 BPM):** alterne A-roll dividido (`split-talking-head-card`) -> A-roll pleno -> sequências de motion graphic com subcenas contíguas -> retorno para A-roll de fechamento.

---

## Verificação Obrigatória Antes de Entregar

Nunca declare o vídeo pronto sem rodar no projeto gerado:

```bash
hyperframes lint <dir> --json
hyperframes check <dir> --json
hyperframes snapshot <dir> --at <tempos_chave> --output <dir>/out/snaps --json
```

Inspecione todos os quadros capturados com `view_file` para confirmar ausência de cortes, legibilidade das fontes `Editorial Serif` / `Courier Prime` e equilíbrio de composição antes de rodar `hyperframes render`.
