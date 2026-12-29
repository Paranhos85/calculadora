# SPEC.md — Calculadora Sonora

## 1. Visão Geral
Aplicativo de calculadora simples com feedback sonoro ao pressionar os botões, desenvolvido em fluxo de **vibe coding** com Gemini e versionado no GitHub.

- **Repositório GitHub (privado):** `https://github.com/Paranhos85/calculadora`

## 2. Objetivos do MVP (Versão 1.0)
- Operações matemáticas básicas: soma (`+`), subtração (`−`), multiplicação (`×`), divisão (`÷`), porcentagem (`%`), separador decimal (`,`), limpar (`AC`), apagar último dígito (`⌫`) e igual (`=`).
- Feedback sonoro sintetizado via **Web Audio API** ao pressionar os botões, com 3 perfis selecionáveis (**Mecânico**, **Bipe Retrô** e **Marimba**) e botão de silenciar/ativar.
- Histórico rápido dos últimos cálculos (clicável para reutilizar o resultado).
- Suporte a toque/clique e teclado físico.
- Interface responsiva (celular e desktop).

## 3. Stack Tecnológica
- **Front-end:** HTML5, CSS3 e JavaScript puro (zero dependências externas).
- **Áudio:** Web Audio API nativa do navegador.
- **Versionamento:** Git + GitHub (`Paranhos85/calculadora`).

## 4. Estrutura do Projeto
- `index.html` — Aplicativo completo (HTML, CSS e JS autocontidos).
- `SPEC.md` — Documento vivo de contexto, escopo e decisões técnicas.
- `.gitignore` — Arquivos temporários e de sistema ignorados pelo Git.

## 5. Regras de Desenvolvimento (Workflow)
- **Branches:** Uma branch por funcionalidade (`feat/...`, `fix/...`), mantendo a `main` sempre funcional.
- **Commits:** Pequenos, frequentes e descritivos (padrão Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`).
- **Escopo por rodada:** Uma entrega ou correção bem definida por vez, validada antes do próximo passo.
- **Documentação viva:** Atualizar este `SPEC.md` sempre que mudarmos a stack, estrutura de pastas ou funcionalidades principais.
