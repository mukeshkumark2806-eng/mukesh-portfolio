import SectionHeading from '../components/SectionHeading'
import { accomplishments } from '../data/siteData'

export default function Accomplishments() {
  return (
    <section id="accomplishments" className="section section-alt">
      <div className="container">
        <SectionHeading eyebrow="Accomplishments" title="Accomplishments" />
        <ul className="accomplishments-list">
          {accomplishments.map((item) => (
            <li key={item} className="accomplishment-item">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}