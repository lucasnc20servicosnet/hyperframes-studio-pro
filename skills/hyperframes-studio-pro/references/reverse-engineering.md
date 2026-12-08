# Engenharia Reversa Audiovisual (12 Etapas)

Quando o usuário fornecer vídeos, clipes ou animações de referência, consulte primeiro `/reverse-any-video` (reconstrução fiel) ou `/style-sampling` (nova peça no mesmo estilo), ou `/remotion-to-hyperframes` (código existente), e conduza este protocolo completo:

## Fluxo Analítico e Reconstrutivo

1. **Inspeção técnica integral:** Rode `ffprobe` (resolução, fps, duração exata, codecs, streams de áudio) e extraia metadados de loudness (`hyperframes audio` / `ffmpeg -af volumedetect`).
2. **Mapeamento de cenas, cortes e enquadramentos:** Detecte mudanças de plano via `ffmpeg` (`select='gt(scene,0.3)'`) ou amostragem densa de timestamps para tabelar `t_inicio`, `t_fim`, duração e tipo de corte (seco, dissolve, J/L-cut, wipe).
3. **Extração de quadros representativos:** Extraia frames no início, pico de movimento, meio e saída de cada cena (`ffmpeg -ss <t> -frames:v 1`) e inspecione visualmente via `view_file`.
4. **Decomposição visual:** Documente famílias tipográficas (peso, tracking, alinhamento, caixa), hexadecimais exatos da paleta, texturas/grão, sombras, molduras e elementos gráficos vetoriais.
5. **Decodificação de curvas e transições:** Meça deslocamentos entre frames consecutivos (`t`, `t+0.1s`, `t+0.2s`) para identificar se a curva é snappy (`power3.out`), com overshoot (`back.out`), elástica ou linear contínua.
6. **Análise rítmica e sonora:** Identifique entradas de voz, batidas musicais (`hyperframes audio --only moments`), risers e impactos SFX alinhados às transições visuais.
7. **Separação rigorosa entre fato e hipótese:**
   - **Observação verificada:** Dados medidos diretamente por `ffprobe`, pixels dos frames extraídos, espectrograma/loudness, timestamps exatos.
   - **Hipótese técnica:** Inferência de fonte exata não incorporada, plugin original (ex.: blur óptico, shader específico) ou curva intermediária estimada.
8. **Consulta às skills oficiais:** Aplique `/reverse-any-video` (comparação quadro a quadro) e `/hyperframes-registry` para blocos equivalentes já prontos.
9. **Reconstrução em HyperFrames:** Implemente cada cena com timelines pausadas determinísticas (`window.__timelines`), máscaras, vetores e ativos autorizados.
10. **Comparação visual lado a lado:** Use `npx hyperframes snapshot --against <referencia.mp4> --at <timestamps>` ou `npx hyperframes compare` e inspecione visualmente as diferenças.
11. **Registro de deltas e limitações:** Documente desvios inevitáveis (ex.: ausência de fonte proprietária substituída por família equivalente local, ou WebGL SwiftShader sem shader WebGPU).
12. **Componentização reutilizável:** Se a técnica reconstruída for genérica e original (não protegida), isole-a e siga o fluxo de promoção da biblioteca criativa (`references/creative-library.md`).

## Ética e Direitos Autorais

- Um vídeo de referência autoriza estudo de linguagem, ritmo, composição e técnica de movimento — **nunca** a cópia literal de marcas registradas, logotipos de terceiros, vozes clonadas sem consentimento, músicas protegidas ou filmagens com direitos autorais sem licença explícita do usuário.
- Substitua sempre mídias protegidas por ativos próprios do cliente, ativos gerados localmente ou itens livres/autorizados pelo usuário.
