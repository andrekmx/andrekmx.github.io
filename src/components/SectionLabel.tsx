export function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <h2 className="section__label mono">
      <span className="section__n">{n}</span> — {title}
    </h2>
  )
}
