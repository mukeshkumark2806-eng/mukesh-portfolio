export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <h3 className="project-title">{project.name}</h3>
      <p className="project-description">{project.description}</p>
      {project.technologies.length > 0 && (
        <ul className="project-tech">
          {project.technologies.map((tech) => (
            <li key={tech} className="tech-tag">
              {tech}
            </li>
          ))}
        </ul>
      )}
      <div className="project-links">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer noopener"
          className="btn btn-outline"
        >
          GitHub
        </a>
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary"
          >
            Live Demo
          </a>
        ) : (
          <span className="btn btn-disabled">Coming Soon</span>
        )}
      </div>
    </article>
  )
}