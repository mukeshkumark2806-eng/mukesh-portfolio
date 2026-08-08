import SectionHeading from '../components/SectionHeading'
import ExperienceCard from '../components/ExperienceCard'
import { experience } from '../data/siteData'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Experience"
        />
        <div className="experience-list">
          {experience.map((item) => (
            <ExperienceCard key={item.role} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}