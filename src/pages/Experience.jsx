import { useState } from 'react'
import { experience } from '../data/experience'
import Footer from '../components/Footer'

function initials(name) {
  return name
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

// Enlarged logo beside each job. Falls back to a lettered tile if the image
// is missing or fails to load.
function ExpLogo({ company, logo }) {
  const [errored, setErrored] = useState(false)
  if (logo && !errored) {
    return (
      <div className="exp-logo">
        <img src={logo} alt={`${company} logo`} onError={() => setErrored(true)} />
      </div>
    )
  }
  return <div className="exp-logo exp-logo-fallback">{initials(company)}</div>
}

export default function Experience() {
  return (
    <div>
      <h1 className="page-title">Experience</h1>
      <p className="page-intro">
        A look at the roles where I've applied and sharpened my skills.
      </p>

      <div className="exp-list">
        {experience.map((job, i) => (
          <div className="exp-item" key={i}>
            <ExpLogo company={job.company} logo={job.logo} />
            <div className="exp-body">
              <div className="exp-company">{job.company}</div>
              <div className="exp-role">
                {job.role}
                {job.location ? ` · ${job.location}` : ''}
              </div>
              {job.description && <div className="exp-desc">{job.description}</div>}
              {job.bullets && job.bullets.length > 0 && (
                <ul className="exp-bullets">
                  {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              )}
            </div>
            <div className="exp-dates">{job.dates}</div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  )
}
