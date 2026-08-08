import { siteInfo } from '../data/siteData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-name">{siteInfo.name}</p>
        <ul className="footer-links">
          <li>
            <a href={siteInfo.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </li>
          <li>
            <a
              href={siteInfo.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${siteInfo.email}`}>Email</a>
          </li>
        </ul>
        <p className="footer-copy">
          &copy; {year} {siteInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}