# Portfólio pessoal do André — Design

Data: 2026-12-05

## Intenção

Um site de portfólio para o André (GitHub: `andrekmx`), dev full-stack em formação
(bio: "Estudante apaixonado por criar soluções com JS, Python, React e Node.js").
Ele tem poucos projetos ainda, então o site precisa fazer cada um render bastante
e deixar claro, em segundos, quem ele é, o que sabe fazer e como falar com ele.

**Público:** recrutadores (vagas) e quem procura um freelancer. Os dois chegam ao
mesmo lugar: ver provas de que ele entrega (projetos) e achar o contato rápido.

**Sucesso:** um visitante entende "André, dev full-stack, React/Node/TS/Python" no
topo, vê os projetos como prints grandes e bem apresentados, e chega ao contato
sem esforço. O código do próprio portfólio é limpo o bastante para servir de
amostra para um recrutador que abrir o repositório.

## Objetivos

- Página única com quatro seções: topo (hero), projetos, sobre, contato.
- Projetos apresentados de forma **visual**: print grande dentro de uma moldura de
  janela de navegador, com número, nome, descrição curta e tecnologias.
- Fácil de crescer: adicionar um projeto = adicionar um item numa lista de dados.
- Hospedagem gratuita no GitHub Pages, publicada automaticamente a cada `push`.
- Responsivo (celular e desktop) e acessível (contraste, navegação por teclado,
  texto alternativo nos prints).

## Não-objetivos

- Blog, várias páginas, painel administrativo, CMS.
- Formulário de contato com backend (contato é por links).
- Versão em inglês (pode vir depois; não planejar agora).
- Domínio próprio pago.

## Anti-objetivos (o que faria o site fracassar mesmo funcionando)

- **Cara de "feito por IA"**: gradientes coloridos, brilhos, bolhas de cor,
  glassmorphism. O André rejeitou explicitamente esse visual.
- Links quebrados para repositórios privados (o recrutador clica e cai num 404).
- Mostrar projeto fraco que diminui o resto (a calculadora Python, que se descreve
  como "um teste", fica de fora).

## Restrições

- GitHub Pages (grátis), repositório público `andrekmx/andrekmx.github.io`, para o
  site ficar na raiz: `https://andrekmx.github.io/`. Esse repositório ainda não existe.
- React + Vite, build e deploy via GitHub Actions (grátis em repositório público).
- Textos em português do Brasil.
- `git` e `gh` já instalados e autenticados como `andrekmx` na máquina do André.

## Abordagens consideradas

1. **React + Vite (escolhida).** O portfólio vira prova de React, que está na bio e
   é muito pedido em vagas. Projetos viram uma lista de dados renderizada em
   componentes. Custo: etapa de build, resolvida com GitHub Actions automático.
2. **HTML, CSS e JS puro.** Mais simples e leve, sem build. Mostra menos do nível de
   um dev full-stack. Descartada pelo André em favor da 1.
3. Next.js / Astro: descartados por complexidade sem ganho para uma página única.

## Visual (aprovado no mockup)

Base: estilo "F — grafite editorial", com o topo do estilo "A".

- **Fundo:** grafite `#16181c` com uma grade quadriculada sutil (linhas ~`#ffffff08`,
  passo ~24px). Texto principal `#e8e8e8`, secundário `#8a8f98`, bordas `#2c2f36`.
- **Cor de destaque única:** verde-limão `#c6f135`, usada com parcimônia
  (`$ whoami`, números dos projetos, botão principal, uma palavra no contato).
- **Tipografia:** sans-serif moderna para títulos e texto; monoespaçada para
  detalhes "de dev" (navegação, rótulos de seção, tecnologias, `$ whoami`).
- **Navegação:** `<andré />` à esquerda; `01 projetos · 02 sobre · 03 contato` à
  direita, em monoespaçada, com rolagem suave até as seções.
- **Topo (hero, estilo A):** `$ whoami` em verde → "André — Dev Full-Stack" grande →
  "React · Node.js · TypeScript · Python" em mono → botões **Fale comigo**
  (verde, cheio), **GitHub** e **LinkedIn** (contorno) → indicador
  "● disponível para freelas e vagas".
- **Projetos:** cada projeto é uma janela de navegador grande (barra com três
  bolinhas e o nome do projeto no lugar da URL) contendo o print, seguida de:
  número em verde (`01`), nome, descrição curta e etiquetas de tecnologia.
  Empilhados um por linha, largos. Rótulo de seção: `01 — projetos`.
- **Sobre:** foto + texto curto + lista de tecnologias. Rótulo `02 — sobre`.
- **Contato:** "Tem um projeto ou uma vaga? **Vamos conversar.**" (a segunda parte
  em verde) + links: e-mail, LinkedIn, GitHub, WhatsApp. Rótulo `03 — contato`.

O mockup aprovado está em
`.superpowers/brainstorm/537-1796482261/content/pagina-completa.html`.

## Projetos a exibir (nesta ordem)

Repositórios privados aparecem só com print e descrição, **sem botão de código**.
O botão de código aparece apenas quando o repositório é público.

1. **organiza** (privado) — site pessoal de organização: lembretes com pop-up,
   calendário, timers e notas. HTML, CSS e JavaScript puro, dados no `localStorage`.
2. **Livro de Contas** — um projeto só, contado como evolução (decisão do André):
   app de gastos compartilhados de um grupo, com divisão e "quem deve a quem".
   - *v1* (`Site-para-controle-de-despesas`, público): React + API Express + SQLite.
   - *v2* (`livro-de-contas`, privado): React 19 + TypeScript, banco D1 (Cloudflare)
     com API, autorização por grupo e migrações versionadas.
   A descrição conta essa evolução em uma ou duas frases. O botão de código aponta
   para o repositório público da v1. Print: o da v2 se der para rodar; senão, o da v1.
   O link de publicação privada da v2 não aparece no site.
3. **Este portfólio** (público após publicar) — React + Vite. Mostra botão de código.

Fica de fora: `Calculadora-python`.

## Prints

Nenhum projeto tem endereço público com print pronto. Plano: rodar cada projeto
localmente e capturar os prints no navegador, com dados de exemplo (nunca dados
reais do André). `organiza` roda com `python -m http.server`;
`Site-para-controle-de-despesas` roda com `npm run setup && npm run dev`
(Node 24.14+). `livro-de-contas` é mais pesado (Vinext + D1); se não rodar fácil,
o André fornece o print. Enquanto um print não existir, o card mostra um
placeholder neutro na mesma moldura.

## Conteúdo que o André ainda fornece

O site é construído com textos de exemplo marcados como tal, para ele trocar:
- Texto do "Sobre" e foto.
- Links: LinkedIn, WhatsApp, e-mail de contato público.

Nada disso bloqueia a construção.

## Decisões tomadas por mim (Claude), não pelo André

- Calculadora Python fora da lista.
- Repositório `andrekmx.github.io` para o site ficar na raiz.
- Projetos privados sem botão de código.
- Textos de exemplo no lugar do "Sobre", da foto e dos links de contato.

## Deixado para quem construir

- Estrutura de pastas e componentes; formato da lista de projetos.
- Fontes exatas (gratuitas, ex.: Google Fonts ou fontes do sistema) dentro da
  direção acima.
- Animações discretas (ex.: aparecer ao rolar), desde que sóbrias.
- Detalhes do workflow do GitHub Actions para Pages.
- Favicon e metadados de compartilhamento (título, descrição, imagem).
