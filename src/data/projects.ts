// Lista de projetos. Para adicionar um novo, copie um bloco e edite.
//
// Print: salve em src/assets/prints/ com o mesmo nome do slug (ex.: organiza.png).
//        Ele aparece sozinho. Sem print, o card mostra uma moldura vazia no lugar.
// codeUrl: link do repositório. Deixe de fora se o repositório for privado.
// liveUrl: link do projeto funcionando, se estiver publicado.

const prints = import.meta.glob<string>('../assets/prints/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

export function printFor(slug: string): string | undefined {
  const entry = Object.entries(prints).find(([path]) =>
    path.split('/').pop()?.startsWith(slug + '.'),
  )
  return entry?.[1]
}

export type Project = {
  slug: string
  name: string
  windowTitle: string
  description: string
  tags: string[]
  imageAlt?: string
  codeUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'saldo',
    name: 'Saldo',
    windowTitle: 'saldo',
    description:
      'Controle de gastos pessoais que importa o CSV do extrato de qualquer banco e descobre sozinho as colunas, o formato das datas e dos valores. Categoriza as transações com regras que aprendem com as correções, mostra gráficos mensais, alertas de orçamento e gastos recorrentes, e exporta para Excel. Os dados ficam só no navegador.',
    tags: ['React', 'TypeScript', 'Vite', 'Vitest', 'SVG', 'CSV e Excel'],
    imageAlt: 'Painel do Saldo com receitas e despesas dos últimos 12 meses e gastos por categoria',
  },
  {
    slug: 'organiza',
    name: 'organiza',
    windowTitle: 'organiza',
    description:
      'Central de organização pessoal: lembretes com pop-up e som, calendário mensal, vários timers ao mesmo tempo e bloco de notas com busca. Feito sem frameworks, com os dados salvos só no navegador.',
    tags: ['JavaScript', 'HTML', 'CSS', 'localStorage'],
    imageAlt: 'Painel do organiza com eventos do dia, lembretes, timers e nota rápida',
  },
  {
    slug: 'livro-de-contas',
    name: 'Livro de Contas',
    windowTitle: 'livro-de-contas',
    description:
      'Divide os gastos de um grupo e mostra quem deve a quem, sugerindo acertos que reduzem os pagamentos. Começou com React, Express e SQLite e evoluiu para TypeScript, com API própria, banco D1, autorização por grupo e migrações versionadas.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'Cloudflare D1'],
    imageAlt: 'Tela do Livro de Contas com pessoas do grupo, gastos e saldos',
    codeUrl: 'https://github.com/andrekmx/Site-para-controle-de-despesas',
  },
  {
    slug: 'portfolio',
    name: 'Este portfólio',
    windowTitle: 'andrekmx.github.io',
    description:
      'O site que você está vendo. Página única em React e TypeScript, com os projetos vindos de uma lista de dados e publicação automática no GitHub Pages a cada push.',
    tags: ['React', 'TypeScript', 'Vite', 'GitHub Actions'],
    imageAlt: 'Topo deste portfólio',
    codeUrl: 'https://github.com/andrekmx/andrekmx.github.io',
  },
]
