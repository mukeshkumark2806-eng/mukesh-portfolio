import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import { projects } from '../data/siteData'

const filterCategories = ['All', 'AI/ML', 'Web Dev', 'Backend']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="section section--projects" data-reveal>
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Featured Work & Systems"
          subtitle="Architected applications spanning AI/ML anti-piracy tools, prompt engineering workbenches, and secure voting systems."
        />

        <div className="projects-filter-bar">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              {cat === 'All' && <span className="filter-count">{projects.length}</span>}
              {cat !== 'All' && (
                <span className="filter-count">
                  {projects.filter((p) => p.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id || project.name}
              project={project}
              index={index}
              featured={project.featured || index === 0}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  )
}