import Footer from '../components/Footer'

const RESUME_PDF = '/resume.pdf'
// Rendered page images of the resume (reliable preview in every browser).
const RESUME_PAGES = ['/resume-page-1.png']

export default function Resume() {
  return (
    <div>
      <h1 className="page-title">Resume</h1>
      <p className="page-intro">
        A full preview of my resume is below. You can also open it in a new tab
        or download a copy.
      </p>

      <div className="resume-actions">
        <a className="btn-pill" href={RESUME_PDF} target="_blank" rel="noreferrer">Open in new tab</a>
        <a className="btn-pill btn-pill-solid" href={RESUME_PDF} download="Kenan-Al-Khateeb-Resume.pdf">Download PDF</a>
      </div>

      <div className="resume-preview">
        {RESUME_PAGES.map((src, i) => (
          <img key={i} src={src} alt={`Resume page ${i + 1}`} className="resume-page" />
        ))}
      </div>

      <Footer />
    </div>
  )
}
