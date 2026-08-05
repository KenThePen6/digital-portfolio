import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <Link to="/">Home</Link>
      <Link to="/experience">Experience</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/resume">Resume</Link>
      <Link to="/contact">Contact</Link>
    </footer>
  )
}
