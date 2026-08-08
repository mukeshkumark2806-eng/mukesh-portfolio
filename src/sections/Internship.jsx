import SectionHeading from '../components/SectionHeading'
import { internship } from '../data/siteData'
import { Network, Calendar, MapPin, Building2, CheckCircle2, Award } from 'lucide-react'

export default function Internship() {
  return (
    <section id="internship" className="section section-alt section--internship" data-reveal>
      <div className="container">
        <SectionHeading index="06" eyebrow="Industry Experience" title="Internship Spotlight" />

        <div className="internship-glass-card">
          <div className="internship-glow-bg" aria-hidden="true" />
          
          <div className="internship-header">
            <div className="internship-icon-badge">
              <Network size={28} />
            </div>
            <div>
              <div className="internship-badge">
                <Award size={12} /> Upcoming / Industry Exposure
              </div>
              <h3 className="internship-title">{internship.title}</h3>
              <p className="internship-org">
                <Building2 size={16} /> {internship.organization}
              </p>
            </div>
          </div>

          <div className="internship-meta-row">
            <span className="internship-meta-pill">
              <MapPin size={14} /> {internship.location}
            </span>
            <span className="internship-meta-pill">
              <Calendar size={14} /> {internship.duration}
            </span>
          </div>

          <p className="internship-description">{internship.description}</p>

          {internship.skillsAcquired && internship.skillsAcquired.length > 0 && (
            <div className="internship-skills-wrapper">
              <h4 className="internship-skills-title">Key Core Competencies &amp; Protocols</h4>
              <div className="internship-skills-grid">
                {internship.skillsAcquired.map((skill) => (
                  <span key={skill} className="internship-skill-chip">
                    <CheckCircle2 size={14} className="chip-icon" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}