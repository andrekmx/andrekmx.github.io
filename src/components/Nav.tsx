const items = [
  { n: '01', label: 'projetos', href: '#projetos' },
  { n: '02', label: 'sobre', href: '#sobre' },
  { n: '03', label: 'contato', href: '#contato' },
]

export function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="nav__logo mono" href="#topo" aria-label="André, voltar ao topo">
          &lt;andré /&gt;
        </a>
        <nav aria-label="Seções">
          <ul className="nav__list mono">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>
                  <span className="nav__n">{item.n}</span> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
