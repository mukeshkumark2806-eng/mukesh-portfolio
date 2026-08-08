import { siteInfo } from '../data/siteData'
import { ArrowRight, Download, Mail, Sparkles, Code2, Award, Terminal, Brain } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'

const exploreTags = [
  { name: 'LLMs & RAG', icon: Brain },
  { name: 'Spring Boot', icon: Terminal },
  { name: 'AI/ML Systems', icon: Sparkles },
  { name: 'Full-Stack React', icon: Code2 },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-env" aria-hidden="true">
        <span className="hero-orb hero-orb--1" />
        <span className="hero-orb hero-orb--2" />
        <span className="hero-ring" />
        <span className="hero-glass hero-glass--1" />
        <span className="hero-glass hero-glass--2" />
      </div>

      <div className="container hero-container">
        <div className="hero-main-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <Sparkles size={13} className="hero-badge-sparkle" />
            <span>Open to Internship &amp; Project Roles</span>
          </div>

          <span className="hero-eyebrow">
            <Terminal size={14} className="hero-eyebrow-icon" />
            B.E. Computer Science &amp; Design Student @ RMKEC
          </span>

          <h1 className="hero-name">
            <span className="hero-name-gradient">{siteInfo.name}</span>
          </h1>

          <h2 className="hero-title">{siteInfo.title}</h2>

          <p className="hero-intro">{siteInfo.tagline}</p>

          <div className="hero-explore-container">
            <span className="hero-explore-label">Core Tech Focus</span>
            <ul className="hero-explore" aria-label="Currently exploring">
              {exploreTags.map((tag) => {
                const Icon = tag.icon
                return (
                  <li key={tag.name} className="hero-explore-tag">
                    <Icon size={13} className="tag-icon" />
                    <span>{tag.name}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-glow">
              Explore Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-outline">
              <Mail size={16} /> Contact Me
            </a>
            <a
              href="/resume.pdf"
              download="K_Mukesh_Kumar_Resume.pdf"
              className="btn btn-ghost"
            >
              <Download size={16} /> Resume
            </a>
            <a
              href={siteInfo.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-icon-only"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={siteInfo.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-icon-only"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>

        <div className="hero-bento-side">
          <div className="hero-bento-card hero-bento-card--stats">
            <div className="bento-stat-item">
              <span className="bento-stat-number">8.06</span>
              <span className="bento-stat-label">CGPA (CS &amp; Design)</span>
            </div>
            <div className="bento-stat-divider" aria-hidden="true" />
            <div className="bento-stat-item">
              <span className="bento-stat-number">6+</span>
              <span className="bento-stat-label">Built Projects</span>
            </div>
            <div className="bento-stat-divider" aria-hidden="true" />
            <div className="bento-stat-item">
              <span className="bento-stat-number">2028</span>
              <span className="bento-stat-label">Graduation Year</span>
            </div>
          </div>

          <div className="hero-bento-card hero-bento-card--feature">
            <div className="bento-feature-icon">
              <Award size={24} />
            </div>
            <div className="bento-feature-info">
              <h4>MSME Hackathon Participant</h4>
              <p>Built SportsShield AI Anti-Piracy &amp; VoteWise Digital Systems</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
