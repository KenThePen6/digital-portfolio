import { LinkIcon, ExternalIcon } from './icons'

// Turns "AI Research Assistant" into "AR" for the placeholder logo tile
function initials(name) {
  return name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export default function ProjectCard({ project }) {
  const { name, description, tech = [], links = {}, featured } = project
  return (
    <article className="card">
      {featured && <span className="card-star" title="Featured">★</span>}
      <div className="card-logo">{initials(name)}</div>
      <h3 className="card-name">{name}</h3>
      <p className="card-desc">{description}</p>

      {tech.length > 0 && (
        <div className="card-tech">
          {tech.map((t) => (
            <span key={t} className="tech-chip">{t}</span>
          ))}
        </div>
      )}

      <div className="card-links">
        {links.source && (
          <a className="card-link" href={links.source} target="_blank" rel="noreferrer">
            <LinkIcon /> Source Code
          </a>
        )}
        {links.demo && (
          <a className="card-link" href={links.demo} target="_blank" rel="noreferrer">
            <ExternalIcon /> Live Demo
          </a>
        )}
        {links.article && (
          <a className="card-link" href={links.article} target="_blank" rel="noreferrer">
            <ExternalIcon /> Article
          </a>
        )}
      </div>
    </article>
  )
}
