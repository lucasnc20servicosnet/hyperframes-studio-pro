# Direção de Arte e Sistemas Visuais

Construa um sistema visual autoral antes de animar qualquer cena. Nunca reutilize identidades de um cliente em outro.

## 1. Isolamento por Cliente

- Armazene tokens e mídias específicas do cliente dentro da pasta do projeto do cliente (`projects/<cliente>/brand/tokens.json` e `projects/<cliente>/assets/`).
- Nunca misture logos, paletas, fontes licenciadas ou gravações privadas na biblioteca criativa compartilhada (`library/`).
- Use variáveis CSS (`--brand-bg`, `--brand-accent`, `--brand-font-display`, `--brand-font-body`) e atributos `data-var-*` do HyperFrames para parametrizar cenas sem acoplamento.

## 2. Especificação Obrigatória do Sistema Visual

Defina em todo projeto um documento ou JSON contendo:

1. **Paleta cromática:** Cor base (fundo), superfície elevada, cor primária de marca, acento de energia, cor semântica de alerta/sucesso e razão mínima de contraste WCAG (garanta legibilidade no `hyperframes check`).
2. **Tipografia:** Par display + corpo + mono. No HyperFrames, use famílias embutidas (`Archivo Black`, `Outfit`, `Inter`, `JetBrains Mono`, `Space Mono`, `Playfair Display`, etc.) ou `@font-face` apontando para `assets/fonts/*.woff2`. Respeite piso tipográfico de leitura (`>= 28px` em 1080p para texto informativo).
3. **Hierarquia visual:** Máximo de 3 níveis simultâneos por quadro (gancho/título, apoio/dado, contexto/badge).
4. **Grid e margens de segurança:**
   - Action-safe: 90% centrais (`inset 5%`).
   - Title-safe: 80% centrais (`inset 10%`, i.e. `192px` laterais e `108px` verticais em 1920×1080).
5. **Composição:** Equilíbrio assimétrico, ponto focal claro, respiro negativo deliberado e separação figura-fundo.
6. **Texturas e profundidade:** Grão cinematográfico sutil (`media-treatment`), vinheta controlada, gradientes radiais suaves ou iluminação volumétrica — evitando gradientes neon genéricos de UI web.
7. **Elementos gráficos:** Filetes, retículas, marcadores de telemetria, molduras e motivos vetoriais consistentes entre cenas.
8. **Linguagem de movimento:** Assinatura física da marca (ex.: editorial preciso `power3.out`, técnico mecânico `expo.out`, orgânico fluido `sine.inOut`).
9. **Ritmo audiovisual:** Cadência de cortes por ato (gancho rápido 1,5–2,5s; desenvolvimento 3–5s; respiro/payoff 2–4s).
10. **Diretrizes de transição:** Máximo de 2 famílias de transição por filme (ex.: wipe por máscara direcional + match cut geométrico).
11. **Tratamento cromático:** Consistência de temperatura, contraste e saturação sobre filmagens reais via `npx hyperframes media-treatment` (`/media-use`), nunca improvise filtros CSS ad-hoc em `<video>`/`<img>`.
