# Especificação Técnica — Vídeo 01 (`se7en-ranking-3m-pro`)

```text
GOAL:    Conduzir o proprietário de clínica por uma jornada arquitetônica visceral do 5º ao 1º lugar — revelando cada gargalo invisível de caixa, imposto, aquisição, comercial e centralização até a distinção definitiva entre casca oca (faturamento) e núcleo sólido (lucro) — sem uma única palavra escrita na tela.
OUTPUT:  HyperFrames 0.10.23, 1080 x 1920 (9:16), 30 fps, MP4 H.264 High yuv420p + AAC 48 kHz estéreo intacto.
TIME:    119.701s x 30 fps = 3591 frames exatos (duração integral da locução original).
LOOK:    Identidade editorial SE7EN Gestão (ASSETS ANIMACOES):
         - Polaridade Clara (Papel Técnico 3D): #F1F1EF (radial #FAF9F6 -> #E2E1DC), grade técnica 3D inclinada com malha fina 27px + malha principal 162px + cruzes '+' de 9px, arcos #D0D0D0 suaves, linhas técnicas 2px #141414, volumes porcelana acetinada com sombras difusas multicamada.
         - Polaridade Escura (Galeria Obsidiana): #141414 (radial #241F18 -> #141414), colunas e prismas grafite #262626, barra lateral especular em metal escovado (#F1F1EF -> #8E8C87 -> #1E1E1D), dourado champagne #AC9472 (roughness 0.38, metalness 0.78) reservado para valor real, conexões validadas, núcleo de lucro e Tríade SE7EN.
         - ZERO legendas, ZERO textos animados, ZERO números, ZERO marcas-d'água textuais.
OBJECTS: - Scene 01: 5 monólitos arquitetônicos escalonados em Three.js WebGL2 + octaedro dourado + retícula projetada 3D->2D.
         - Scene 02: Fachada circular prateada ("saldo bancário") varrida por lente X-ray diagonal, abrindo 4 estratos paralelos em Z (custos, margem, equilíbrio, lucro).
         - Scene 03: Balança arquitetônica D3/SVG em escala ampla (740px) calibrada por 4 cilindros -> sobrecarga assimétrica e dispersão ("empresa desorganizada").
         - Scene 04: 3 câmaras/monólitos tributários alinhados em perspectiva 3D (regime, benefício fiscal, estrutura societária) atravessados por feixe dourado.
         - Scene 05: Rampa ascendente com 3 fissuras verticais drenando 40% do fluxo luminoso ("resultado pelo caminho") até trava final.
         - Scene 06: Disparo caótico em 12 vetores dispersos errando alvos ocos -> entrada de trilhos Bézier convergentes.
         - Scene 07: 6 colunas cilíndricas verticais com rack-focus seletivo + anéis D3 destacando 2 canais de retorno real.
         - Scene 08: Cápsula isolada de mensagem morfando em esteira diagonal de 4 estações com mostradores orbitais sincronizados.
         - Scene 09: Fluxo dourado escapando por vão escuro -> duas garras metálicas escovadas fecham no pico 84.17s ("follow up") lançando o nó para o eixo #1.
         - Scene 10: Three.js WebGL2 — monólito central esmagado por 8 pesos orbitais ("centralizar" 88.4s -> "emprego caro" 98.5s) fratura e redistribui carga para 4 torres satélite conectadas por treliças 3D->2D.
         - Scene 11: Three.js WebGL2 — contraste monumental casca wireframe vazia vs octaedro dourado maciço (pico 107.05s) -> dobra em blueprint/manual -> Tríade geométrica SE7EN estabilizada em dolly-out.
DEPTH:   3 planos obrigatórios em todas as 11 cenas (BG 0.35x, MG 1.0x dentro da safe zone universal 9:16, FG 1.55x com elementos de lente e barra metálica escovada).
MOTION:  5 estágios via CustomEase (se7enLaunch, se7enCam, se7enSnap, se7enExit) + follow-through de anéis/retículas + motion blur óptico em whips/mergulhos.
AUDIO:   voiceover.wav original intacto (119.701333s) com data-volume="0.87" para headroom <= -1.2 dBTP sem clipping nem alteração de velocidade.
BANNED:  Cartões retangulares pequenos repetitivos com dock abaixo; fundos vazios; qualquer palavra/número/legenda; cortes genéricos; movimentos mecânicos lineares; elementos fora da safe-zone universal 9:16.
QA:      hyperframes lint, hyperframes check --json (0 erros, 0 avisos), snapshot --review, render H.264 --quality delivery, ffprobe, volumedetect, hyperframes audio e inspeção visual direta do MP4 final.
```
