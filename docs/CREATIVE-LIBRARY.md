# Biblioteca Criativa Permanente — HyperFrames Studio Pro

Documentação oficial de arquitetura, governança, testes e integração remota da biblioteca criativa audiovisual permanente em [`lucasnc20servicosnet/hyperframes-studio-pro`](https://github.com/lucasnc20servicosnet/hyperframes-studio-pro).

## 1. Estrutura da Biblioteca

```text
library/
├── CATALOG.json                        # Índice mestre JSON com categorias, política e componentes
├── README.md                           # Guia rápido de uso e comandos
├── categories/                         # 18 categorias oficiais
│   ├── motion-design-2d/
│   ├── motion-design-3d/
│   │   └── orbital-webgl-sculpture/
│   ├── tipografia-cinetica/
│   │   └── kinetic-lockup-wipe/
│   ├── transicoes/
│   │   └── diagonal-clip-transition/
│   ├── mascaras/
│   │   └── iris-aperture-mask/
│   ├── efeitos-visuais/
│   ├── shaders/
│   │   └── glsl-aurora-shader/
│   ├── particulas/
│   │   └── constellation-particle-field/
│   ├── movimentos-de-camera/
│   ├── legendas-animadas/
│   ├── color-grading/
│   ├── sound-design/
│   ├── tecnicas-de-edicao/
│   ├── identidade-visual/
│   ├── infograficos/
│   │   └── radial-telemetry-dial/
│   ├── composicao-digital/
│   ├── estilos-cinematograficos/
│   └── estilos-editoriais/
└── scripts/
    ├── search-library.mjs              # Protocolo de pesquisa automática pré-projeto
    ├── check-duplicates.mjs            # Prevenção multi-sinal de duplicidades
    ├── scaffold-component.mjs          # Criação padronizada em estado experimental
    ├── validate-library.mjs            # Validação de schema, privacidade e harness HyperFrames
    └── promote-component.mjs           # Promoção de estado + versionamento SemVer + CHANGELOG
```

## 2. Os 14 Elementos Obrigatórios por Componente

Todo item indexado em [`library/CATALOG.json`](../library/CATALOG.json) e em `component.json` contém:

1. **`id`**: Identificador único em kebab-case (`a-z0-9-`).
2. **`name` e `description`**: Título claro e descrição técnica da finalidade audiovisual.
3. **`category` e `tags`**: Uma das 18 categorias oficiais + etiquetas indexáveis para busca.
4. **`source`** (`src/<id>.html`): Código-fonte HyperFrames editável, determinístico e autocontido.
5. **`parameters`**: Lista estruturada de variáveis CSS (`--accent`, `--bg`, `--fg`, etc.), `data-var-text` e constantes ajustáveis.
6. **`dependencies`**: Versões exigidas de `hyperframes` e runtimes (`gsap`, `three`, `d3`, `webgl2`, etc.).
7. **`implementation`** (`README.md`): Instruções objetivas de montagem e integração na timeline.
8. **`example`** (`example.html`): Cena executável mínima montando a sub-composição para teste isolado.
9. **`demo`** (`demo/preview.png` + `captureAt`): Quadro PNG real capturado no Chrome Headless Shell via `hyperframes snapshot`.
10. **`origin`**: Origem documentada da técnica (ex.: projeto interno generalizado ou estudo autoral).
11. **`licenseAndRights`**: Licença de código/ativos e garantia de ausência de materiais restritos de terceiros.
12. **`knownLimitations`**: Restrições técnicas reais (ex.: calibração 16:9, render WebGL2 via ANGLE SwiftShader em VM sem GPU física).
13. **`version`**: Versão semântica **SemVer** (`MAJOR.MINOR.PATCH`) acompanhada de `CHANGELOG.md`.
14. **`validationStatus`**: Um de três estados oficiais (`experimental`, `validado`, `aprovado`).

## 3. Estados do Ciclo de Vida e Governança

| Estado | Significado | Critério de Entrada |
| --- | --- | --- |
| `experimental` | Técnica em desenvolvimento, adaptação ou análise inicial | Gerado via `scaffold-component.mjs` (`0.1.x`); sinalizado com aviso na busca |
| `validado` | Aprovado em testes automatizados e inspeção visual | Passa 100% em `validate-library.mjs --test-components --render-demos` (`lint`, `check` e `snapshot`) |
| `aprovado` | Padrão oficial de produção do estúdio | Requer estado `validado` **e** flag explícita `--approved-by-user` após revisão humana |

> Tentativas de promover diretamente para `aprovado` sem `--approved-by-user` ou sem validação prévia são **recusadas com código de saída 1**.

## 4. Protocolo Automático Antes de Iniciar Novos Projetos

Antes de escrever qualquer novo efeito, transição, gráfico ou cena do zero em um projeto HyperFrames:

1. **Pesquisar na Biblioteca Privada:**
   ```bash
   node library/scripts/search-library.mjs --query "wipe mask 3d" --json
   ```
   Filtros disponíveis: `--category <slug>`, `--tag <tag>`, `--status <experimental|validado|aprovado>`, `--engine <gsap|three|d3|webgl2>`. A ordenação prioriza automaticamente `aprovado` > `validado` > `experimental`.
2. **Consultar o Catálogo Oficial do HyperFrames:**
   ```bash
   hyperframes catalog --json
   ```
3. **Adaptar em vez de duplicar:** Se um componente atender com parametrização de cores/tipografia/duração, copie o HTML para o projeto cliente sem alterar os padrões neutros da biblioteca.

## 5. Prevenção de Duplicidades, Testes e Versionamento

- **Prevenção de duplicidades (`check-duplicates.mjs`):** Avalia colisão de `id` exato, slug normalizado, hash SHA-256 normalizado do código-fonte (`sourceFingerprint`), similaridade léxica Jaccard (`>= 0.88` bloqueia; `>= 0.72` alerta) e sobreposição elevada de tags na mesma categoria.
- **Harness de validação isolada (`validate-library.mjs`):** Verifica todas as 18 categorias, presença dos 14 campos obrigatórios, SemVer, política anti-Premiere/After Effects e ausência de padrões sensíveis/confidenciais; em `--test-components`, monta um projeto temporário isolado em `/tmp`, injeta dependências locais de `assets/vendor/` e executa `hyperframes lint`, `hyperframes check` e `hyperframes snapshot --no-end`.
- **Versionamento (`promote-component.mjs`):** Atualiza `version`, `sourceHash`, `lastValidatedAt`, `component.json`, `library/CATALOG.json` e adiciona entrada cronológica em `CHANGELOG.md`.

## 6. Política de Privacidade e Crescimento Progressivo

- **Sigilo de clientes:** É proibido salvar vídeos brutos, fotos privadas, locuções, marcas registradas, nomes de clientes, segredos ou tokens dentro de `library/`. Toda técnica extraída de produção ou engenharia reversa (`/reverse-any-video`) passa obrigatoriamente por higienização e substituição de ativos por geometria, vetores ou shaders procedurais neutros.
- **Crescimento contínuo:** Cada nova produção ou estudo de referência aprovado alimenta a biblioteca como novo componente parametrizado em `experimental` -> `validado` -> `aprovado`.

## 7. Como Conectar a Biblioteca aos Futuros Projetos Remotos do Antigravity

### Método A — Multi-Repositório no Antigravity (Recomendado)

Ao iniciar um novo projeto audiovisual em um repositório de cliente/campanha no Google Antigravity:

1. Adicione **dois repositórios** em *Project Resources* do projeto no Antigravity:
   - O repositório da produção/cliente (onde o vídeo será desenvolvido e renderizado).
   - O repositório privado **`lucasnc20servicosnet/hyperframes-studio-pro`**.
2. O Antigravity montará a biblioteca em `/home/antigravity/lucasnc20servicosnet/hyperframes-studio-pro`.
3. A skill global `hyperframes-studio-pro` (instalada via **Customizations > Skills** usando [`dist/hyperframes-studio-pro.zip`](../dist/hyperframes-studio-pro.zip)) detecta automaticamente `library/CATALOG.json` no passo `studio-preflight.mjs` e consulta a biblioteca antes de iniciar a composição.

### Método B — Via `gh` CLI em Projetos com Plugin GitHub Conectado

Se o novo projeto remoto tiver apenas o repositório do cliente montado e o plugin **GitHub (`gh`)** conectado com acesso a `lucasnc20servicosnet/hyperframes-studio-pro`:

```bash
# 1. Consultar o índice oficial diretamente via GitHub API (somente leitura)
gh api repos/lucasnc20servicosnet/hyperframes-studio-pro/contents/library/CATALOG.json \
  --jq '.content' | base64 -d > /tmp/studio-catalog.json

# 2. Ou clonar localmente para consulta/pesquisa durante a sessão
gh repo clone lucasnc20servicosnet/hyperframes-studio-pro /tmp/hyperframes-studio-library -- --depth=1
node /tmp/hyperframes-studio-library/library/scripts/search-library.mjs --query "kinetic" --json
```

> **Regra de isolamento ao contribuir de volta:** caso desenvolva um componente genérico digno de promoção durante o projeto de um cliente, remova 100% dos ativos/nomes do cliente antes de registrá-lo em `lucasnc20servicosnet/hyperframes-studio-pro`.
