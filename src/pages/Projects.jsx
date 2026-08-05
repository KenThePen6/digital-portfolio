import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import Footer from '../components/Footer'

export default function Projects() {
  const main = projects.filter((p) => p.tier === 'main')
  const side = projects.filter((p) => p.tier === 'side')

  return (
    <div>
      <h1 className="page-title">Personal Projects</h1>
      <p className="page-intro">
        I've worked on a variety of projects to grow as a developer and explore
        the technologies I'm interested in. Building with tools I'm unfamiliar
        with has consistently helped me understand them far better in the long run.
      </p>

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
