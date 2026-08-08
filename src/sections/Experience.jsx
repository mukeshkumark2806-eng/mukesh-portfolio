import SectionHeading from '../components/SectionHeading'
import ExperienceCard from '../components/ExperienceCard'
import { experience } from '../data/siteData'

export default function Experience() {
  return (
    <section id="experience" className="section section--experience" data-reveal>
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Experience"
          title="Experience"
        />
        <ol className="timeline">
          {experience.map((item, index) => (
            <ExperienceCard key={item.role} item={item} index={index} />
          ))}
        </ol>
      </div>
    </section>
  )
}