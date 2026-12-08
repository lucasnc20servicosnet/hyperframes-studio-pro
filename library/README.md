# Biblioteca Criativa Audiovisual — HyperFrames Studio Pro

Acervo privado permanente e modular de técnicas audiovisuais reutilizáveis exclusivamente em **HyperFrames**, organizado em 18 categorias oficiais e indexado em [`CATALOG.json`](CATALOG.json).

## Categorias Oficiais (18)

| Slug | Categoria | Slug | Categoria |
| --- | --- | --- | --- |
| `motion-design-2d` | Motion Design 2D | `legendas-animadas` | Legendas Animadas |
| `motion-design-3d` | Motion Design 3D | `color-grading` | Color Grading |
| `tipografia-cinetica` | Tipografia Cinética | `sound-design` | Sound Design |
| `transicoes` | Transições | `tecnicas-de-edicao` | Técnicas de Edição |
| `mascaras` | Máscaras | `identidade-visual` | Identidade Visual |
| `efeitos-visuais` | Efeitos Visuais | `infograficos` | Infográficos |
| `shaders` | Shaders | `composicao-digital` | Composição Digital |
| `particulas` | Partículas | `estilos-cinematograficos` | Estilos Cinematográficos |
| `movimentos-de-camera` | Movimentos de Câmera | `estilos-editoriais` | Estilos Editoriais |

## Estados do Ciclo de Vida

1. **`experimental`** — Componente recém-criado ou em estudo técnico (`v0.1.x`). Pode ser inspecionado, mas exibe aviso até passar na validação real.
2. **`validado`** — Aprovado no harness isolado do HyperFrames (`hyperframes lint`, `hyperframes check`, captura de `demo/preview.png` e inspeção visual).
3. **`aprovado`** — Padrão oficial da biblioteca; promoção **somente com autorização explícita do usuário** (`--approved-by-user`).

## Protocolo Rápido de Uso e Governança

```bash
# 1. Pesquisar antes de criar do zero (protocolo automático)
node library/scripts/search-library.mjs --query "wipe mask" --json

# 2. Verificar duplicidades antes de adicionar novo componente
node library/scripts/check-duplicates.mjs --id <slug> --name "<Nome>" --category <cat> --tags <tags> --src <arquivo.html> --json

# 3. Criar novo componente em estado experimental com os 14 campos obrigatórios
node library/scripts/scaffold-component.mjs --id <slug> --name "<Nome>" --category <cat> --tags <t1,t2>

# 4. Validar estrutura, privacidade, deduplicação, HyperFrames check e gerar demo/preview.png
node library/scripts/validate-library.mjs --test-components --render-demos --json

# 5. Promover estado com bump SemVer e CHANGELOG.md automático
node library/scripts/promote-component.mjs --id <slug> --to validado --bump minor --note "Validado no showcase"
```

## Regras Inegociáveis

1. **Zero dados confidenciais:** Proibido incluir mídias brutas de clientes, locuções privadas, marcas proprietárias, nomes de clientes ou tokens.
2. **14 elementos obrigatórios por componente:** ID único, nome/descrição, categoria/tags, código editável (`src/`), parâmetros, dependências, instruções (`README.md`), exemplo executável (`example.html`), demonstração visual (`demo/preview.png`), origem, licença/direitos, limitações conhecidas, versão SemVer (`CHANGELOG.md`) e `validationStatus`.
3. **Documentação completa de conexão remota:** Consulte [`../docs/CREATIVE-LIBRARY.md`](../docs/CREATIVE-LIBRARY.md).
