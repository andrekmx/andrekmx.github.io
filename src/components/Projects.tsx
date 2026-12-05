import type { ReactNode } from 'react'
import { printFor, projects, type Project } from '../data/projects.ts'
import { SectionLabel } from './SectionLabel.tsx'

export function Projects() {
  return (
    <section id="projetos" className="section container">
      <SectionLabel n="01" title="projetos" />
      <ol className="projects">
        {projects.map((project, i) => (
          <ProjectItem key={project.slug} project={project} index={i + 1} />
        ))}
      </ol>
    </section>
  )
}

function ProjectItem({ project, index }: { project: Project; index: number }) {
  const image = printFor(project.slug)

  return (
    <li className="project reveal">
      <BrowserWindow title={project.windowTitle}>
        {image ? (
          <img
            src={image}
            alt={project.imageAlt ?? `Print do projeto ${project.name}`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="window__empty mono" aria-hidden="true">
            [ print em breve ]
          </div>
        )}
      </BrowserWindow>

      <div className="project__info">
        <span className="project__n mono" aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div className="project__text">
          <h3 className="project__name">{project.name}</h3>
          <p className="project__desc">{project.description}</p>
          <ul className="tags mono" aria-label="Tecnologias">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <div className="project__links">
          {project.liveUrl && (
            <a className="btn btn--small" href={project.liveUrl} target="_blank" rel="noreferrer">
              Ver online ↗
            </a>
          )}
          {project.codeUrl ? (
            <a className="btn btn--small" href={project.codeUrl} target="_blank" rel="noreferrer">
              Código ↗
            </a>
          ) : (
            <span className="project__private mono">código privado</span>
          )}
        </div>
      </div>
    </li>
  )
}

function BrowserWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="window">
      <div className="window__bar" aria-hidden="true">
        <span className="window__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="window__url mono">{title}</span>
      </div>
      <div className="window__body">{children}</div>
    </div>
  )
}
