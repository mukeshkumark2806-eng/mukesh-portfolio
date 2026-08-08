import SectionHeading from '../components/SectionHeading'
import { internship } from '../data/siteData'

export default function Internship() {
  return (
    <section id="internship" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Internship" title="Internship" />
        <div className="internship-card">
          <h3 className="internship-title">{internship.title}</h3>
          <p className="internship-org">{internship.organization}</p>
          <p className="internship-detail">{internship.location}</p>
          <p className="internship-detail">{internship.duration}</p>
          <p className="internship-description">{internship.description}</p>
        </div>
      </div>
    </section>
  )
}