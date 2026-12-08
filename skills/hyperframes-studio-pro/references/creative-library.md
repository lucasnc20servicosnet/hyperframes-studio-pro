# Biblioteca Criativa Privada e Promoção de Técnicas

## 1. Localização e Ordem de Consulta

Antes de criar qualquer animação, cena ou componente visual do zero, consulte **nesta ordem**:

1. **Biblioteca Criativa Privada:** Repositório privado [`lucasnc20servicosnet/hyperframes-studio-pro`](https://github.com/lucasnc20servicosnet/hyperframes-studio-pro) no diretório [`library/`](../../../library):
   - Índice mestre: `library/catalog.json`
   - Subpastas: `library/components/`, `library/styles/`, `library/techniques/`
   - **Se o repositório estiver montado no workspace:** leia `library/catalog.json` localmente.
   - **Se estiver em outro projeto remoto sem o repositório montado:** tente consultar via `gh api repos/lucasnc20servicosnet/hyperframes-studio-pro/contents/library/catalog.json` (se o acesso privado exigir vínculo ao projeto, informe o usuário para anexar o repositório ao projeto ou aprovar a leitura).
2. **Catálogo Oficial do HyperFrames (`/hyperframes-registry`):** Rode `npx hyperframes catalog --json` e instale blocos/componentes compatíveis com `npx hyperframes add <nome>`.

## 2. Política Estrita de Privacidade da Biblioteca

- **PROIBIDO na biblioteca compartilhada:** mídias brutas de clientes, locuções privadas, fotos, logos proprietários, nomes de clientes, dados confidenciais, chaves de API ou tokens.
- A biblioteca contém **apenas** código genérico parametrizado, paletas de demonstração neutras, placeholders geométricos/procedurais e documentação técnica.

## 3. Fluxo de Promoção de Nova Técnica (9 Etapas)

Quando desenvolver uma nova técnica audiovisual de alto valor durante uma produção:

1. **Isolar o componente:** Extraia o HTML/CSS/JS mínimo e independente para uma composição autocontida.
2. **Remover dependências do cliente:** Exclua textos reais, marcas, fontes licenciadas privadas e ativos do projeto original.
3. **Parametrizar:** Exponha variáveis CSS (`--accent`, `--bg`, `--fg`, `--font-display`) e `data-var-*` / atributos configuráveis para **cores, fontes, duração, intensidade e dimensões**.
4. **Documentar a implementação:** Crie README/metadados explicando contrato de uso, dependências (ex.: GSAP, Three.js, SVG) e pontos de customização.
5. **Gerar demonstração visual:** Crie cena mínima de demonstração usando apenas ativos neutros/procedurais e gere `snapshot`.
6. **Validar funcionamento:** Execute `hyperframes lint --json` e `hyperframes check --json` garantindo `0` erros e inspeção visual aprovada.
7. **Classificar no catálogo:** Defina `id`, `category` (`component` | `style` | `technique`), `tags`, `engines`, `version` (`semver`) e `params` em formato compatível com `library/catalog.json`.
8. **Solicitar aprovação explícita do usuário:** Apresente resumo, prévia/snapshots e diff proposto antes de gravar ou promover na biblioteca principal (`library/`).
9. **Registrar versão e alterações no GitHub:** Somente após aprovação, atualize `library/catalog.json` + arquivos da técnica, faça commit descritivo e push no repositório privado `lucasnc20servicosnet/hyperframes-studio-pro`.
