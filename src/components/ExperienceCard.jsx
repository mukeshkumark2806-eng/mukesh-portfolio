import { Briefcase, Calendar, CheckCircle2, Cpu } from 'lucide-react'

export default function ExperienceCard({ item, index }) {
  const side = index % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'

  return (
    <li className={`timeline-item ${side}`}>
      <span className="timeline-node" aria-hidden="true">
        <span className="timeline-node-pulse" />
      </span>
      <div className="experience-card">
        <div className="experience-card-header">
          <div className="experience-role-wrapper">
            <h3 className="experience-role">{item.role}</h3>
            <span className="experience-org">
              <Briefcase size={14} /> {item.organization}
            </span>
          </div>
          {item.duration && (
            <span className="experience-duration">
              <Calendar size={13} /> {item.duration}
            </span>
          )}
        </div>

        <ul className="experience-points">
          {item.description.map((point, i) => (
            <li key={i} className="experience-detail">
              <CheckCircle2 size={15} className="experience-bullet-icon" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {item.technologies && item.technologies.length > 0 && (
          <div className="experience-tech-stack">
            <span className="tech-stack-label">
              <Cpu size={13} /> Stack:
            </span>
            <div className="tech-stack-tags">
              {item.technologies.map((tech) => (
                <span key={tech} className="tech-tag tech-tag--sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </li>
  )
}