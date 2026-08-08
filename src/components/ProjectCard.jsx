import { useRef } from 'react'
import { ExternalLink, Sparkles, Layers, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './Icons'

export default function ProjectCard({ project, featured = false, index = 0, onSelect }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -7
    const rotateY = ((x - centerX) / centerX) * 7

    cardRef.current.style.setProperty('--mx', `${x}px`)
    cardRef.current.style.setProperty('--my', `${y}px`)
    cardRef.current.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`)
    cardRef.current.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`)
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--rx', '0deg')
    cardRef.current.style.setProperty('--ry', '0deg')
  }

  return (
    <article
      ref={cardRef}
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-card-glass-sheen" aria-hidden="true" />
      <span className="project-card-glow" aria-hidden="true" />
      
      <div className="project-header">
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        
        <div className="project-badges">
          {featured && (
            <span className="project-card-badge">
              <Sparkles size={12} className="icon-sparkle" /> Featured
            </span>
          )}
          {project.category && (
            <span className="project-category-badge">{project.category}</span>
          )}
        </div>
      </div>

      <div className="project-body">
        <h3 className="project-title" onClick={() => onSelect && onSelect(project)}>
          {project.name}
          <ArrowUpRight size={18} className="project-title-icon" />
        </h3>
        
        {project.tagline && <p className="project-tagline">{project.tagline}</p>}
        
        <p className="project-description">{project.description}</p>
        
        {project.stats && (
          <div className="project-quick-stats">
            {Object.entries(project.stats).map(([key, val]) => (
              <div key={key} className="quick-stat-item">
                <span className="stat-label">{key.replace(/([A-Z])/g, ' $1').toLowerCase()}</span>
                <span className="stat-value">{val}</span>
              </div>
            ))}
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <ul className="project-tech">
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-tag">
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="project-links">
        <button
          type="button"
          onClick={() => onSelect && onSelect(project)}
          className="btn btn-ghost btn-sm"
        >
          <Layers size={14} /> Details
        </button>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer noopener"
          className="btn btn-outline btn-sm"
          aria-label={`View ${project.name} source code on GitHub`}
        >
          <GithubIcon size={14} /> GitHub
        </a>
        
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary btn-sm"
            aria-label={`Launch ${project.name} live demo`}
          >
            Live Demo <ExternalLink size={14} />
          </a>
        ) : (
          <span className="btn btn-disabled btn-sm">Coming Soon</span>
        )}
      </div>
    </article>
  )
}