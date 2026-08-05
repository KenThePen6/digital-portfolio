import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import Footer from '../components/Footer'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/icons'

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
}

export default function Home() {
  const main = projects.filter((p) => p.tier === 'main')
  const side = projects.filter((p) => p.tier === 'side')

  return (
    <div>
      <div className="home-grid">
        <div>
          {site.photo ? (
            <img className="avatar" src={site.photo} alt={site.name} />
          ) : (
            <div className="avatar">{initials(site.name)}</div>
          )}

          <h1 className="hero-title">
            <span className="hero-name">{site.name}</span>
          </h1>
          <div className="hero-role">{site.title}</div>
          {site.subtitle && <p className="hero-subtitle">{site.subtitle}</p>}

          <p className="bio">{site.bio}</p>

          <div className="socials">
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
            <Link to="/contact" aria-label="Contact"><MailIcon /></Link>
          </div>
        </div>

        {(site.photoHero || site.photo) && (
          <img className="hero-photo" src={site.photoHero || site.photo} alt={site.name} />
        )}
      </div>

      <h2 className="section-title">Main projects</h2>
      <div className="card-grid">
        {main.map((p) => <ProjectCard key={p.name} project={p} />)}
      </div>

      {side.length > 0 && (
        <>
          <h2 className="section-title">Side projects</h2>
          <div className="card-grid">
            {side.map((p) => <ProjectCard key={p.name} project={p} />)}
          </div>
        </>
      )}

      <Footer />
    </div>
  )
}
