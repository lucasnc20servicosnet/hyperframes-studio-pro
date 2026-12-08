# Edição Sênior, Color Grading e Sound Design

## 1. Gramática Editorial (Justificativa Narrativa)

Toda decisão de corte deve responder a um propósito narrativo, rítmico ou espacial:

- **Jump cut:** Acelera discurso falando-para-câmera eliminando pausas e hesitações; combine com micro-reenquadramento (100% -> 108% ou deslocamento lateral) para parecer intencional.
- **J-cut (áudio entra antes do vídeo):** Introduz a próxima cena sonoramente 0,3s–0,8s antes do corte visual, suavizando transições de assunto.
- **L-cut (áudio permanece após o corte visual):** Mantém voz ou ambiente da cena anterior sobre o início do B-roll seguinte para dar continuidade emocional.
- **Match cut:** Conecta saída da Cena A e entrada da Cena B por forma geométrica, direção de movimento ou eixo visual idêntico.
- **Montagem cinematográfica:** Alterne planos abertos (contexto), médios (ação/sujeito) e fechados/detalhe (ênfase ou prova).
- **B-roll e reenquadramento:** Nunca estique B-roll estático; aplique deriva lenta de câmera ou recortes por máscara vinculados à fala.
- **Legendas personalizadas:** Use um único host dedicado (`data-track-kind="captions"`) na zona title-safe inferior sem colidir com lower-thirds ou rostos.

## 2. Composição Multicamadas no HyperFrames

Organize o `index.html` raiz em faixas limpas (`data-track-index`):

- Camada base: fundo ou A-roll (`<video data-has-audio="true">` ou `muted`).
- Camadas intermediárias: B-roll mascarado, grafismos de contexto e overlays (`data-track-kind="graphics"`).
- Camadas superiores: tipografia cinética, HUD/badges e legendas (`data-track-kind="captions"`).
- Áudios separados: cada faixa em `<audio id="..." class="clip" data-start="..." data-volume="...">` (nunca omitir `id`).

## 3. Direção de Cor e Look

- Inspecione a mídia real antes de graduar (`npx hyperframes media-treatment --selector '<css>' --analyze --json`).
- Aplique correções e presets persistentes com `media-treatment` (`/media-use`), mantendo pele natural e consistência tonal entre A-roll, B-roll e grafismos.

## 4. Sound Design e Mixagem

- Estruture 3 camadas sonoras independentes:
  1. **Voz / Narração:** Presença principal (prioridade absoluta de inteligibilidade). Local gratuito: `npx hyperframes tts` (Kokoro).
  2. **Trilha Musical (BGM):** Sustentação emocional com ducking sob fala (`-18` a `-24 LUFS` abaixo da voz).
  3. **SFX e Pontuação:** Risers 0,4s–0,7s antes de impactos, whooshes em wipes, hits graves em títulos principais e cliques sutis em dados.
- Em ambiente headless sem áudio físico, valide obrigatoriamente cada faixa e o mix final com:
  - `npx hyperframes audio <arquivo> --only loudness --json`
  - `ffmpeg -hide_banner -nostats -i <final.mp4> -af volumedetect -f null -` (garantindo ausência de silêncio inesperado e `max_volume < -1.0 dB` sem clipping).
