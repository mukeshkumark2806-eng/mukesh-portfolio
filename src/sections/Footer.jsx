import { siteInfo } from '../data/siteData'
import { ArrowUp, Mail, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <Sparkles size={16} className="logo-sparkle" />
            <span>{siteInfo.logo}</span>
          </a>
          <p className="footer-tagline">
            Designing &amp; Engineering AI, Web, and Backend Systems.
          </p>
        </div>

        <ul className="footer-links">
          <li>
            <a href={siteInfo.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
              <GithubIcon size={16} /> GitHub
            </a>
          </li>
          <li>
            <a href={siteInfo.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${siteInfo.email}`} aria-label="Email">
              <Mail size={16} /> Email
            </a>
          </li>
        </ul>

        <div className="footer-right">
          <p className="footer-copy">
            &copy; {year} {siteInfo.name}. All rights reserved.
          </p>
          <button
            type="button"
            className="btn-back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}