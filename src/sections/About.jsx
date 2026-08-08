import SectionHeading from '../components/SectionHeading'
import { siteInfo } from '../data/siteData'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow="About" title="About Me" />
        <div className="about-content">
          <p>{siteInfo.about}</p>
        </div>
      </div>
    </section>
  )
}