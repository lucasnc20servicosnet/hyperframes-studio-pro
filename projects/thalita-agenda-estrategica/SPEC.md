# SPEC — Da Agenda Vazia à Gestão Estratégica (`thalita-agenda-estrategica`)

GOAL:    Traduzir visualmente, sem nenhuma palavra ou legenda na tela, o diagnóstico completo da Consultora Thalita — do excesso de mensagens perdidas no caminho e baixa ocupação na agenda até a estruturação integrada de ponta a ponta entre o primeiro interesse e a consulta confirmada.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16), 30 fps, H.264 High + AAC 48 kHz stereo original intacto
TIME:    78.037 s x 30 fps = 2341 frames (duração exata do áudio `Consultora Thalita • Fechando o mês com poucas consultas.mp4`).

LOOK:    - Prioridade absoluta à linguagem editorial sóbria da SE7EN Gestão (`ASSETS ANIMACOES`) combinada às 3 referências 2.5D:
           - Fundo claro: gradiente radial off-white `#F1F1EF` -> `#E6E5E0`, grade fina `#D0D0D0` (`1px`), cubos isométricos 3D `#FFFFFF` com sombras difusas (`0 24px 44px -12px rgba(20,20,20,0.14)`), anéis concêntricos finos `stroke-linecap: round`.
           - Fundo escuro: gradiente radial obsidiana `#221D16` / `#262626` -> `#141414`, colunas arquitetônicas laterais em prateado/grafite escovado, canais rebaixados escuros abrigando placas modulares `#F1F1EF`, linhas de grade em perspectiva central e partículas discretas determinísticas `mulberry32`.
           - Destaque estratégico único: dourado discreto `#AC9472` (variando com highlight `#C9B391` apenas para gargalos críticos, etapa confirmada, fluxos conectados e ponto focal de convergência).
         - Zero texto, zero letras, zero algarismos e zero marcas d'água em todas as 10 composições.
         - Safe-zone estrita (`1080x1920`): elementos focais sempre dentro de `y in [310, 1210]`, `x in [140, 860]` acima de `y=840` e largura `<= 460px` centrada em `x=540` abaixo de `y=840`.

MOTION:  - CustomEase global `studioEase` = `"M0,0 C0.16,0.92 0.24,1 1,1"`; `snapEase` = `"power3.out"`; `exitEase` = `"power2.in"`; câmera `sine.inOut` / `power2.inOut`.
         - Câmera 2.5D dedicada (`perspective: 1400px`) em cada cena, mantendo paralaxe entre grade/fundo, plano médio e objetos elevados; transições motivadas por objetos em quadro (íris radial sólida `opacity: 1`, zoom orbital em perspectiva, match-cut pelo eixo vertical).

BANNED:  - Zero legendas, zero transcrição, zero palavras animadas, zero títulos ou textos decorativos;
         - Zero números/estatísticas fictícias;
         - Zero desenhos infantis ou ícones cartunescos;
         - Zero cortes bruscos sem motivação ou ghosting translúcido entre mundos claros e escuros;
         - Zero blocos estáticos por mais de 2 segundos.

QA:      - Verificar `hyperframes lint --json` (0 erros, 0 avisos) e `hyperframes check --json` (0 erros, 0 avisos).
         - Inspecionar snapshots `review-beats.jpg`, `review-phone.jpg`, todas as emendas `review-seam-*` e prancha decodificada do MP4 final em momentos críticos de todas as 10 cenas.
