# Constellation Particle Field (`constellation-particle-field`)

- **Categoria:** `particulas`
- **Tags:** `particles`, `canvas`, `seeded`, `mulberry32`, `constellation`, `hf-seek`
- **Status / Versão:** `experimental` — `v0.1.0`

## Descrição

Campo de partículas conectadas em Canvas 2D 100% determinístico via PRNG mulberry32 e evento hf-seek.

## Parâmetros Personalizáveis

- `--dot-primary` (`color`, padrão: `#38bdf8`): Cor principal das partículas e linhas de conexão
- `--dot-secondary` (`color`, padrão: `#f59e0b`): Cor secundária de destaque para ~32% dos nós
- `label` (`data-var-text`, padrão: `MULBERRY32 SEEDED CONSTELLATION`): Etiqueta técnica inferior
- `seed` (`number`, padrão: `90210`): Semente determinística do gerador mulberry32
- `nodeCount` (`number`, padrão: `56`): Quantidade de partículas na cena
- `linkDistance` (`number`, padrão: `220`): Distância máxima em px para desenhar arestas

## Dependências

- `hyperframes` (`>=0.10.23`)

## Como Implementar no HyperFrames

1. Copie `categories/particulas/constellation-particle-field/src/constellation-particle-field.html` para `compositions/constellation-particle-field.html` no seu projeto HyperFrames.
2. Garanta o carregamento das dependências listadas acima em `assets/vendor/` (se aplicável).
3. Monte a sub-composição na timeline principal:

```html
<div
  class="clip"
  data-track-kind="graphics"
  data-composition-id="constellation-particle-field"
  data-composition-src="compositions/constellation-particle-field.html"
  data-start="0"
  data-duration="3.0"
></div>
```

4. Consulte [`example.html`](./example.html) para o exemplo completo de montagem e [`demo/preview.png`](./demo/preview.png) para referência visual (capturada em `1.5s`).

## Origem, Licença e Limitações

- **Origem:** Extraído e generalizado do projeto interno studio-showcase (Cena 3 — campo determinístico de partículas)
- **Licença e Direitos:** Autoral HyperFrames Studio Pro em Canvas 2D puro e PRNG mulberry32; sem dependências externas.

### Limitações Conhecidas

- Canvas configurado para 1920x1080; contagens acima de 200 nós aumentam o custo O(n^2) de cálculo das arestas.
