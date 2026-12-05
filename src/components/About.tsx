import { profile } from '../data/profile.ts'
import { SectionLabel } from './SectionLabel.tsx'

export function About() {
  return (
    <section id="sobre" className="section container">
      <SectionLabel n="02" title="sobre" />
      <div className="about reveal">
        <img
          className="about__photo"
          src={profile.photo}
          alt={`Foto de ${profile.name}`}
          width={160}
          height={160}
          loading="lazy"
        />
        <div className="about__text">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h3 className="about__subtitle mono">tecnologias</h3>
          <ul className="tags tags--large mono">
            {profile.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
