import { siteInfo } from '../data/siteData'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <h1 className="hero-name">{siteInfo.name}</h1>
        <p className="hero-title">{siteInfo.title}</p>
        <p className="hero-intro">{siteInfo.tagline}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
          <a
            href={siteInfo.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-ghost"
          >
            GitHub
          </a>
          <a
            href={siteInfo.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-ghost"
          >
            LinkedIn
          </a>
          <a
            href="/resume.pdf"
            download="K Mukesh Kumar Resume.pdf"
            className="btn btn-ghost"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}