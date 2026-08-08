import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { skillCategories } from '../data/siteData'

export default function Skills() {
  return (
    <section id="skills" className="section section-alt section--skills" data-reveal>
      <div className="container">
        <SectionHeading index="02" eyebrow="Skills" title="Technical Skills" />
        <div className="skills-nodes" aria-hidden="true">
          <span className="skills-node skills-node--1" />
          <span className="skills-node skills-node--2" />
          <span className="skills-node skills-node--3" />
          <span className="skills-node skills-node--4" />
          <span className="skills-node skills-node--5" />
        </div>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.category}
              index={index + 1}
              category={category.category}
              skills={category.skills}
            />
          ))}
        </div>
      </div>
    </section>
  )
}