# Biblioteca Criativa Privada e Promoção de Técnicas

## 1. Localização e Protocolo Automático de Pesquisa

Antes de construir qualquer animação, cena ou componente visual do zero, execute **obrigatoriamente nesta ordem**:

1. **Pesquisa Automática na Biblioteca Criativa Privada** ([`lucasnc20servicosnet/hyperframes-studio-pro`](https://github.com/lucasnc20servicosnet/hyperframes-studio-pro) -> [`library/`](../../../library)):
   - Índice mestre: `library/CATALOG.json`
   - Estrutura por 18 categorias: `library/categories/<categoria>/<id>/`
   - **Se o repositório estiver montado no workspace:** execute `node library/scripts/search-library.mjs --query "<tema>" [--category <slug>] [--status validado] --json` (priorizando `aprovado` > `validado` > `experimental`).
   - **Em outros projetos remotos sem o repositório montado:** leia `library/CATALOG.json` via `gh api repos/lucasnc20servicosnet/hyperframes-studio-pro/contents/library/CATALOG.json` (quando conectado ao projeto) ou anexe o repositório privado nos recursos do projeto no Antigravity (veja `docs/CREATIVE-LIBRARY.md`).
2. **Catálogo Oficial do HyperFrames (`/hyperframes-registry`):** Execute `hyperframes catalog --json` e instale blocos compatíveis com `hyperframes add <nome>`.

## 2. Estados de Ciclo de Vida e 18 Categorias

- **Estados:** `experimental` (rascunho/estudo em avaliação) -> `validado` (aprovado em harness real `lint` + `check` + `snapshot`) -> `aprovado` (somente após aprovação explícita do usuário com `--approved-by-user`).
- **Categorias Oficiais (18):** `motion-design-2d`, `motion-design-3d`, `tipografia-cinetica`, `transicoes`, `mascaras`, `efeitos-visuais`, `shaders`, `particulas`, `movimentos-de-camera`, `legendas-animadas`, `color-grading`, `sound-design`, `tecnicas-de-edicao`, `identidade-visual`, `infograficos`, `composicao-digital`, `estilos-cinematograficos`, `estilos-editoriais`.

## 3. Política Estrita de Privacidade

- **PROIBIDO na biblioteca compartilhada:** mídias brutas de clientes, locuções privadas, fotos, logos proprietários, nomes de clientes, dados confidenciais, chaves de API ou tokens.
- A biblioteca contém **apenas** código genérico parametrizado, paletas de demonstração neutras, placeholders geométricos/procedurais e documentação técnica.

## 4. Fluxo de Promoção, Deduplicação e Versionamento (9 Etapas)

Ao criar uma nova técnica audiovisual reutilizável durante uma produção:

1. **Verificar duplicidade antes:** Rode `node library/scripts/check-duplicates.mjs --id <id> --name "<Nome>" --category <cat> --tags <tags> [--src <arquivo.html>] --json`.
2. **Isolar e limpar dependências do cliente:** Extraia o HTML/CSS/JS autocontido removendo textos reais, marcas e mídias privadas.
3. **Parametrizar:** Exponha tokens CSS (`--accent`, `--bg`, `--fg`, etc.) e `data-var-text` para **cores, fontes, duração, intensidade e dimensões**.
4. **Registrar em `experimental`:** Use `node library/scripts/scaffold-component.mjs` para gerar os 14 campos obrigatórios em `component.json`, `README.md`, `CHANGELOG.md` e `CATALOG.json`.
5. **Documentar origem, licença e limitações:** Registre `origin`, `licenseAndRights` e `knownLimitations` reais (ex.: SwiftShader CPU, 16:9).
6. **Validar e renderizar demonstração:** Rode `node library/scripts/validate-library.mjs --id <id> --test-components --render-demos --json` (`lint`, `check` e `snapshot` em `demo/preview.png`) e inspecione visualmente a imagem.
7. **Promover para `validado`:** Execute `node library/scripts/promote-component.mjs --id <id> --to validado --bump minor` (atualiza SemVer e `CHANGELOG.md`).
8. **Solicitar aprovação explícita do usuário para `aprovado`:** Apresente resumo, `demo/preview.png` e limitações ao usuário; só após aceite rode `promote-component.mjs --id <id> --to aprovado --approved-by-user`.
9. **Persistir no GitHub:** Faça commit descritivo e push no repositório privado `lucasnc20servicosnet/hyperframes-studio-pro`.
