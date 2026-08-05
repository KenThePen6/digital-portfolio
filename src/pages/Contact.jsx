import { site } from '../data/site'
import Footer from '../components/Footer'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/icons'

export default function Contact() {
  return (
    <div>
      <h1 className="page-title">Ways to Connect with Me</h1>
      <p className="page-intro">
        Thanks for your interest in getting in touch. I welcome feedback,
        questions, and opportunities. The quickest way to reach me is by email at{' '}
        <a href={`mailto:${site.email}`} style={{ color: 'var(--teal-accent)' }}>{site.email}</a>
        , and I do my best to respond within a day. You can also find me on the
        platforms below — I look forward to hearing from you!
      </p>

      <div className="contact-links">
        <div className="contact-row">
          <GitHubIcon />
          <a href={site.github} target="_blank" rel="noreferrer">Follow on GitHub</a>
        </div>
        <div className="contact-row">
          <LinkedInIcon />
          <a href={site.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
        </div>
        <div className="contact-row">
          <MailIcon />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>

      <Footer />
    </div>
  )
}
