import SectionHeading from '../components/SectionHeading'
import { siteInfo } from '../data/siteData'
import { MapPin, Mail, GraduationCap, Cpu, Sparkles, CheckCircle } from 'lucide-react'

const highlights = [
  'Artificial Intelligence & ML Systems',
  'Java Spring Boot & REST APIs',
  'Python Data & Embedded IoT Engineering',
  'UI/UX & Interactive Web Applications',
]

export default function About() {
  return (
    <section id="about" className="section section--about" data-reveal>
      <div className="about-deco" aria-hidden="true">
        <span className="about-deco-shape about-deco-shape--1" />
        <span className="about-deco-shape about-deco-shape--2" />
        <span className="about-deco-shape about-deco-shape--3" />
      </div>

      <div className="container">
        <SectionHeading index="01" eyebrow="About Me" title="Turning Ideas into Practical Tech" />

        <div className="about-bento-grid">
          <div className="about-bento-card about-bento-card--bio">
            <div className="about-bio-header">
              <span className="about-avatar-placeholder">
                <Sparkles size={24} className="avatar-icon" />
              </span>
              <div>
                <h3 className="about-name">{siteInfo.name}</h3>
                <p className="about-role">Computer Science &amp; Design Student</p>
              </div>
            </div>

            <p className="about-text">{siteInfo.about}</p>

            <div className="about-highlights-grid">
              {highlights.map((item) => (
                <div key={item} className="about-highlight-pill">
                  <CheckCircle size={14} className="icon-check" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-bento-card about-bento-card--info">
            <h4 className="bento-info-title">Quick Information</h4>
            <ul className="about-meta-list">
              <li className="meta-item">
                <div className="meta-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="meta-label">Location</span>
                  <strong className="meta-value">{siteInfo.location}</strong>
                </div>
              </li>
              <li className="meta-item">
                <div className="meta-icon">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <span className="meta-label">Education</span>
                  <strong className="meta-value">B.E. Computer Science &amp; Design</strong>
                </div>
              </li>
              <li className="meta-item">
                <div className="meta-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="meta-label">Email Contact</span>
                  <strong className="meta-value">
                    <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
                  </strong>
                </div>
              </li>
            </ul>
          </div>

          <div className="about-bento-card about-bento-card--focus">
            <div className="focus-header">
              <Cpu size={20} className="focus-icon" />
              <h4>Core Engineering Mindset</h4>
            </div>
            <p className="focus-desc">
              Focusing on building production-grade full stack web architectures, robust AI pipelines, and continuous learning in emerging AI/ML standards like LLMs and RAG.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}