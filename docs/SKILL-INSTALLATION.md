# Instalação da Skill Global `hyperframes-studio-pro`

Este documento descreve a validação estrutural e o procedimento oficial para disponibilizar a Agent Skill pessoal **`hyperframes-studio-pro`** em toda a sua conta no **Google Antigravity Remoto**.

## 1. Estrutura Validada do Pacote

Fonte versionada no repositório: [`skills/hyperframes-studio-pro/`](../skills/hyperframes-studio-pro)
Pacote pronto para download/transferência: [`dist/hyperframes-studio-pro.zip`](../dist/hyperframes-studio-pro.zip)

```text
hyperframes-studio-pro/
├── SKILL.md
├── references/
│   ├── art-direction.md
│   ├── creative-library.md
│   ├── editorial-and-sound.md
│   ├── motion-craft.md
│   ├── qa-and-remote-limits.md
│   └── reverse-engineering.md
├── scripts/
│   ├── studio-preflight.mjs
│   └── validate-skill.mjs
└── examples/
    ├── brand-tokens-template.json
    ├── kinetic-mask-scene.html
    └── storyboard-template.md
```

## 2. Conformidade com os Limites do Antigravity Remoto

Valide localmente a qualquer momento via:

```bash
node skills/hyperframes-studio-pro/scripts/validate-skill.mjs --json
```

Requisitos verificados automaticamente:
- Presença de `SKILL.md` com frontmatter YAML válido (`name` e `description`).
- `name` em minúsculas com hífens (`hyperframes-studio-pro`, `<= 64` caracteres).
- `description` objetiva em terceira pessoa com gatilhos positivos e negativos (`<= 1.024` caracteres).
- Corpo do `SKILL.md` com carregamento progressivo (`< 500` linhas e `< 24.000` bytes).
- Referências organizadas a 1 nível de profundidade em `references/`.
- Limites rígidos de **Personal Skills** no Antigravity Remoto: **<= 2 MiB** e **<= 100 arquivos** (sem symlinks externos).

## 3. Como Instalar Globalmente na Conta (`Customizations > Skills`)

Embora a skill já tenha sido registrada na sessão atual via ferramenta interna de skills (`~/.gemini/skills/hyperframes-studio-pro/`), sessões remotas futuras criadas em **novos projetos sem este repositório anexado** só recebem a skill global quando ela é enviada para sua conta em **Customizations > Skills**:

1. Baixe a pasta [`skills/hyperframes-studio-pro/`](../skills/hyperframes-studio-pro) (ou baixe e descompacte [`dist/hyperframes-studio-pro.zip`](../dist/hyperframes-studio-pro.zip) para obter a pasta `hyperframes-studio-pro/`).
2. No **Antigravity Web** (`antigravity.google.com`) ou no **Antigravity App**, abra **Customizations > Skills** na barra lateral.
3. Clique em **+ (Add Skill)** e selecione a pasta `hyperframes-studio-pro/` (contendo `SKILL.md`).
4. Inicie uma nova conversa remota (com ou sem repositório anexado) e confirme que `/hyperframes-studio-pro` aparece na lista de skills pessoais ativas.

## 4. Uso em Projetos com o Repositório Anexado

Quando `lucasnc20servicosnet/hyperframes-studio-pro` estiver anexado ao projeto remoto:
- As **9 skills oficiais** do HyperFrames carregam automaticamente de `.agents/skills/`.
- O ambiente de renderização (`Node 22+`, `FFmpeg 8.0.1`, `chrome-headless-shell`, Python, libs npm) é restaurado automaticamente por `.agents/environment.json`.
- A **Biblioteca Criativa Privada** fica acessível localmente em `library/catalog.json`.
