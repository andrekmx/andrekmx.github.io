# andrekmx.github.io

Meu portfólio pessoal: projetos, sobre mim e contato.

**Site:** https://andrekmx.github.io/

Feito com React, TypeScript e Vite. Publicado no GitHub Pages por um workflow do
GitHub Actions a cada push na `main`.

## Rodar localmente

Requisito: Node.js 24 ou superior.

```sh
npm install
npm run dev
```

Abra http://localhost:5173.

## Editar o conteúdo

Todo o conteúdo fica em `src/data/`. Não é preciso mexer nos componentes.

- **`src/data/profile.ts`**: nome, tecnologias, texto do "Sobre", foto e links de contato.
  Links vazios não aparecem no site.
- **`src/data/projects.ts`**: lista de projetos. Para adicionar um, copie um bloco e edite.
- **Prints:** salve em `src/assets/prints/` com o mesmo nome do `slug` do projeto
  (ex.: `organiza.png`). O print aparece sozinho. Tamanho recomendado: 1440×900.

## Estrutura

```
src/
  components/   seções da página (Nav, Hero, Projects, About, Contact, Footer)
  data/         conteúdo editável (perfil e projetos)
  assets/prints prints dos projetos
  hooks/        animação de entrada ao rolar
  styles.css    cores, tipografia e layout
```
