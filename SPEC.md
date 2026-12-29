# SPEC.md — Calculadora Sonora

## 1. Visão Geral
Aplicativo de calculadora com feedback sonoro exclusivo por tecla e fundos ilustrados aleatórios por botão, desenvolvido em fluxo de **vibe coding** com Gemini, versionado no GitHub e instalável como PWA (PC e celular).

- **Repositório GitHub (público):** `Paranhos85/calculadora`
- **Publicação:** GitHub Pages (branch `main`, raiz `/`)

## 2. Funcionalidades Atuais (v2)
- Operações matemáticas básicas: soma (`+`), subtração (`−`), multiplicação (`×`), divisão (`÷`), porcentagem (`%`), separador decimal (`,`), limpar (`AC`), apagar último dígito (`⌫`) e igual (`=`).
- Feedback sonoro sintetizado via **Web Audio API** com modo **Único por tecla** (19 efeitos diferentes), além de **Mecânico**, **Bipe Retrô**, **Marimba** e botão de silenciar.
- Imagens ilustradas procedurais aleatórias em cada botão (22 estilos desenhados via `<canvas>`) e botão **🔀** para embaralhar botões e fundo.
- Histórico rápido dos últimos cálculos (clicável para reutilizar o resultado).
- Suporte a toque/clique, teclado físico e instalação como PWA offline.

## 3. Stack Tecnológica
- **Front-end:** HTML5, CSS3 e JavaScript puro (zero dependências externas).
- **Áudio:** Web Audio API nativa do navegador.
- **Gráficos:** HTML5 Canvas 2D procedural.
- **PWA / Desktop:** `manifest.json`, Service Worker (`sw.js`) e lançador Windows (`Abrir_Calculadora.bat`).

## 4. Estrutura do Projeto
- `index.html` — Estrutura semântica da interface e carregamento dos scripts (`defer`).
- `style.css` — Tema visual, layout responsivo e estilos 3D dos botões.
- `art.js` — Gerador procedural de imagens aleatórias para os botões e fundo (`window.CalcArt`).
- `audio.js` — Sintetizador Web Audio API com sons únicos por tecla e perfis (`window.CalcSound`).
- `app.js` — Lógica da calculadora, estado, histórico, atalhos de teclado e registro do PWA.
- `manifest.json` / `sw.js` / `icon.svg` — Configuração, ícone e cache offline do PWA.
- `Abrir_Calculadora.bat` — Lançador rápido em modo janela de app no Windows.
- `SPEC.md` — Documento vivo de contexto, escopo e decisões técnicas.

## 5. Regras de Desenvolvimento (Workflow)
- **Branches:** Uma branch por funcionalidade (`feat/...`, `fix/...`), mantendo a `main` sempre funcional.
- **Commits:** Pequenos, frequentes e descritivos (padrão Conventional Commits: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`).
- **Escopo por rodada:** Uma entrega ou correção bem definida por vez, validada antes do próximo passo.
- **Documentação viva:** Atualizar este `SPEC.md` sempre que mudarmos a stack, estrutura de pastas ou funcionalidades principais.
