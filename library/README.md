# Biblioteca Criativa Privada — HyperFrames Studio Pro

Repositório privado de componentes, estilos e técnicas audiovisuais reutilizáveis em **HyperFrames**.

## Regras de Governança

1. **Zero dados ou mídias de clientes:** Nunca armazene nomes de clientes, logos proprietários, locuções privadas ou filmagens confidenciais neste diretório.
2. **Parametrização obrigatória:** Todo componente promovido deve expor tokens de cor, tipografia, duração, intensidade e dimensões via variáveis CSS e `data-var-*`.
3. **Promoção somente após validação e aprovação:** Siga o fluxo de 9 passos definido na skill `hyperframes-studio-pro` (`references/creative-library.md`).

## Estrutura

- [`catalog.json`](catalog.json) — Índice estruturado de componentes, estilos e técnicas aprovadas.
- `components/` — Sub-composições HTML/GSAP/SVG/3D isoladas e parametrizadas.
- `styles/` — Sistemas visuais neutros e tokens de direção de arte reutilizáveis.
- `techniques/` — Notas técnicas e padrões de animação validados no ambiente remoto.
