import SectionHeading from '../components/SectionHeading'
import EducationCard from '../components/EducationCard'
import { education } from '../data/siteData'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Education" />
        <div className="education-list">
          {education.map((item) => (
            <EducationCard key={item.college} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}