import { profile } from '../data/profile.ts'

export function Hero() {
  const { links } = profile

  return (
    <section id="topo" className="hero container">
      <p className="hero__prompt mono">
        <span aria-hidden="true">$ </span>whoami
      </p>
      <h1 className="hero__title">
        {profile.name} <span className="hero__dash">—</span>{' '}
        <span className="nowrap">{profile.role}</span>
      </h1>
      <p className="hero__stack mono">{profile.mainStack.join(' · ')}</p>

      <div className="hero__actions">
        <a className="btn btn--primary" href="#contato">
          Fale comigo
        </a>
        <a className="btn" href={links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        {links.linkedin && (
          <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}
        {profile.available && (
          <span className="hero__status mono">
            <span className="dot" aria-hidden="true" /> {profile.availableText}
          </span>
        )}
      </div>
    </section>
  )
}
