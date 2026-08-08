import SectionHeading from '../components/SectionHeading'
import { siteInfo } from '../data/siteData'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Interested in working together or have a question? Reach out any time."
        />
        <div className="contact-links">
          <a href={`mailto:${siteInfo.email}`} className="btn btn-primary">
            Email
          </a>
          <a
            href={siteInfo.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-outline"
          >
            GitHub
          </a>
          <a
            href={siteInfo.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>
        <p className="contact-email">
          <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
        </p>
      </div>
    </section>
  )
}