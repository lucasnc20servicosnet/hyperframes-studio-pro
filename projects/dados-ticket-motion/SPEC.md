# SPEC — Dados & Ticket Motion (`dados-ticket-motion`)

GOAL:    Comunicar de forma puramente visual e tátil a virada de performance — queda de volume na segunda metade versus salto de +30% no valor unitário — preservando 100% da estética editorial Alabaster/Bronze/Obsidiana e zero legendas ou frases extras.
OUTPUT:  HyperFrames, 1080 x 1920 (9:16), 30 fps, H.264 High + AAC 48 kHz stereo intacto
TIME:    8.832 s x 30 fps = 265 frames; ancoragem nos picos acústicos reais:
         t=0.04s início, t=1.33s ("apurou"), t=2.335s ("volumetria" pico máximo),
         t=4.20s ("menor"), t=5.55s pausa dramática, t=5.70s ("ticket"), t=6.84–8.20s ("30% maior").

LOOK:    - Mundo 1 (Cenas 01–02): Papel técnico Alabaster em gradiente radial #f3f3f1 (centro) -> #ecebe7 (55%) -> #dfded9 (borda);
           grade cartesiana inclinada de 120x120 px com filetes rgba(22,22,22,0.065) e cruzes (+) em interseções (ref. 01..04.mp4);
           anéis concêntricos de 760px / 540px traço 14px rgba(22,22,22,0.10) com terminações arredondadas (ref. img_2);
           tinta grafite #161616, superfície elevada #ffffff -> #eae8e2 com chanfro inset 0 2px 3px rgba(255,255,255,0.96)
           e sombra multicamada 0 28px 56px -14px rgba(22,20,16,0.20); acento bronze #8f6838 -> #c49a5b.
         - Mundo 2 (Cena 03): Obsidiana + Bronze em gradiente radial #2c2115 (48% 40%) -> #17130e -> #0e0d0b;
           duas colunas laterais de feixe prateado escovado 56px (#f0efeb -> #7b7974 -> #1d1c1a, x=24 e x=1000, ref. img_6);
           pilares verticais esculturais arredondados na base inferior (ref. img_3) em #24211c com borda especular;
           partículas douradas mulberry32 (#d4b483, 18 unidades, opacidade 0.16–0.42) em paralaxe determinística (ref. img_1);
           anel D3 segmentado dourado stroke 2.5px #d4b483 (ref. img_1) + tríade vetorial conectada (ref. img_6);
           numeral hero +30% em Montserrat 800 112px tabular-nums com tracking -0.03em e gradiente dourado #f6e7c8 -> #c99d5e,
           índices estruturais I / II em JetBrains Mono 700 34px (#363634).
         - Safe-zone estrita: todos os elementos de leitura entre y=320px e y=1180px, x in [120,888] acima de y=840px e x in [120,780] (largura <=470px centrada em x=540px) abaixo de y=840px.

OBJECTS: - Lente Reticular & Moedas (Cena 01, ref. img_2 + img_4): placa circular chanfrada + moedas empilhadas e diamante vetorial stroke 3px #161616/#8f6838 dentro de mira giratória calibrada.
         - Pilares Comparativos de Volume (Cena 02, ref. img_3 + img_4): 6 colunas verticais chanfradas divididas por eixo mediano tracejado entre Bloco I (3 colunas altas: 260/300/240px) e Bloco II (3 colunas comprimindo de 250px para 118/102/86px com curvas/setas tracejadas descendentes e pilha de moedas reduzindo).
         - Complexo de Elevação +30% (Cena 03, ref. img_1 + img_4 + img_6): anel radial D3 de 5 segmentos dourados girando em profundidade, curva parabólica exponencial D3 traçada em ouro, tríade de nós conectados brilhando acima da placa obsídia chanfrada abrigando o contador tabular +30% e torres de moedas douradas ascendendo nas extremidades internas.

MOTION:  - CustomEase global "studioEase" = "M0,0 C0.16,0.92 0.24,1 1,1" (desaceleração longa cinematográfica).
         - exitEase: "power3.in"; cameraEase: "sine.inOut"; bounce controlado: "back.out(1.45)".
         - Câmera 3D dedicada (perspective: 1400px) por cena com rotação/escala contínua sem congelar quadros.
         - Entradas escalonadas (3–6 frames por item), saídas 45% mais curtas que entradas; zero sobreposição dupla nas transições entre cenas.

SHOTS:   - Cena 01 (frames 0–52 | 0.00–1.75s): abertura viva sobre mesa 3D inclinada (rotateX 11deg, rotateZ -5deg), calibração da retícula óptica + barras-sonda sincronizadas a "apurou" (f35–42), push/nivelamento 3D (f40–52) preparando o match cut para Cena 02.
         - Cena 02 (frames 46–172 | 1.52–5.74s): split simétrico em 2 blocos I / II no Alabaster plano; 6 pilares de volume emergem até o pico máximo "volumetria" (f70 | 2.33s); em "menor no segundo semestre" (f111–165 | 3.70–5.50s), o Bloco II comprime 48% enquanto curva descendente e seta vetorial desenham para baixo; compressão focal central aos f165–170 antes da virada.
         - Cena 03 (frames 169–265 | 5.62–8.832s): exatamente no pico "e um ticket" (5.70s), íris sólida Obsidiana/Bronze expande de 0% a 145% (opacity 1); anel D3 segmentado e curva parabólica ascendente disparam para o topo; contador tabular sobe suavemente até travar em +30% (f205–244 | 6.84–8.13s) enquanto a tríade de nós acende e o conjunto sustenta deriva 3D firme até f265 (8.832s).

BANNED:  - Zero legendas, zero transcrição da fala, zero transformação da narração em frases animadas ("volumetria", "segundo semestre", "ticket", "apurou" proibidos na tela);
         - Zero slogans ou chamadas publicitárias inventadas;
         - Zero marcas d'água ou logos de terceiros ("SE7EN", "Go Better");
         - Zero glow neon roxo/azul genérico ou UI de dashboard web com caixas padrão;
         - Zero ghosting de transição por dupla opacidade em cortinas radiais.

QA:      - f0 (0.00s): Frame 0 vivo e nítido na mesa 3D inclinada com retícula e moedas, nunca preto;
         - f40 (1.33s): Calibração alinhada e push para nivelamento;
         - f70 (2.33s): Pilares Bloco I e II simétricos no auge do impacto "volumetria";
         - f135 (4.50s): Bloco II comprimido e seta/curva vetorial descendente perfeitamente legíveis;
         - f171–180 (5.70–6.00s): Íris sólida Obsidiana/Bronze expandindo sem ghosting da Cena 02;
         - f225–265 (7.50–8.832s): +30% travado centralizado no safe-zone com anel D3, curva ascendente e tríade de nós nítidos em desktop e mobile 360px.
