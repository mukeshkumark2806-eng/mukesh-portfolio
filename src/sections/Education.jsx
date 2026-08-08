import SectionHeading from '../components/SectionHeading'
import EducationCard from '../components/EducationCard'
import { education } from '../data/siteData'

export default function Education() {
  return (
    <section id="education" className="section section--education" data-reveal>
      <div className="container">
        <div className="education-deco" aria-hidden="true">
          <span className="education-deco-ring education-deco-ring--1" />
          <span className="education-deco-ring education-deco-ring--2" />
          <span className="education-deco-core" />
        </div>
        <SectionHeading index="07" eyebrow="Education" title="Education" />
        <div className="education-list">
          {education.map((item) => (
            <EducationCard key={item.college} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}