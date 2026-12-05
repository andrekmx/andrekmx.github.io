import { profile } from '../data/profile.ts'
import { SectionLabel } from './SectionLabel.tsx'

export function Contact() {
  const { links } = profile

  const contacts = [
    links.email && { label: 'e-mail', value: links.email, href: `mailto:${links.email}` },
    links.linkedin && {
      label: 'linkedin',
      value: decodeURI(links.linkedin)
        .replace(/^https?:\/\/(www\.)?/, '')
        .replace(/\/$/, ''),
      href: links.linkedin,
    },
    { label: 'github', value: `github.com/${profile.github}`, href: links.github },
    links.whatsapp && {
      label: 'whatsapp',
      value: 'mandar mensagem',
      href: `https://wa.me/${links.whatsapp}`,
    },
  ].filter((c): c is { label: string; value: string; href: string } => Boolean(c))

  return (
    <section id="contato" className="section container">
      <SectionLabel n="03" title="contato" />
      <div className="contact reveal">
        <p className="contact__title">
          Tem um projeto ou uma vaga? <span className="accent">Vamos conversar.</span>
        </p>
        <ul className="contact__list">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="contact__label mono">{c.label}</span>
                <span className="contact__value">{c.value}</span>
                <span className="contact__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
