import { useEffect } from 'react'
import { X, ExternalLink, Sparkles, CheckCircle2, Cpu } from 'lucide-react'
import { GithubIcon } from './Icons'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project modal"
        >
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-category">{project.category || 'Featured Work'}</span>
          <h2 className="modal-title">{project.name}</h2>
          {project.tagline && <p className="modal-tagline">{project.tagline}</p>}
        </div>

        <div className="modal-body">
          <p className="modal-description">{project.description}</p>

          {project.stats && (
            <div className="modal-stats-grid">
              {Object.entries(project.stats).map(([k, v]) => (
                <div key={k} className="modal-stat-card">
                  <span className="modal-stat-val">{v}</span>
                  <span className="modal-stat-key">{k.replace(/([A-Z])/g, ' $1')}</span>
                </div>
              ))}
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="modal-section">
              <h4 className="modal-subtitle">
                <Sparkles size={16} className="modal-icon" /> Key Highlights &amp; Features
              </h4>
              <ul className="modal-highlights-list">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="modal-highlight-item">
                    <CheckCircle2 size={16} className="icon-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.technologies && project.technologies.length > 0 && (
            <div className="modal-section">
              <h4 className="modal-subtitle">
                <Cpu size={16} className="modal-icon" /> Technologies &amp; Architecture
              </h4>
              <div className="modal-tech-pills">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag modal-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-outline"
          >
            <GithubIcon size={16} /> View Repository
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary"
            >
              Launch Live Demo <ExternalLink size={16} />
            </a>
          ) : (
            <span className="btn btn-disabled">Demo Coming Soon</span>
          )}
        </div>
      </div>
    </div>
  )
}
