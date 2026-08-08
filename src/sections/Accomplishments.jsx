import SectionHeading from '../components/SectionHeading'
import { accomplishments } from '../data/siteData'
import { Trophy, ShieldCheck, Code, Award, Sparkles } from 'lucide-react'

const iconMap = {
  Trophy: Trophy,
  ShieldCheck: ShieldCheck,
  Code: Code,
  Award: Award,
}

export default function Accomplishments() {
  return (
    <section id="accomplishments" className="section section-alt section--accomplishments" data-reveal>
      <div className="container">
        <SectionHeading
          index="08"
          eyebrow="Recognitions"
          title="Accomplishments &amp; Milestones"
          subtitle="Key technical achievements, hackathons, and published platforms."
        />

        <div className="accomplishments-grid">
          {accomplishments.map((item, index) => {
            const IconComponent = (typeof item === 'object' && item.icon && iconMap[item.icon])
              ? iconMap[item.icon]
              : Sparkles
            const title = typeof item === 'string' ? item : item.title
            const category = typeof item === 'object' ? item.category : 'Achievement'
            const desc = typeof item === 'object' ? item.desc : ''

            return (
              <div key={title} className="accomplishment-card">
                <div className="accomplishment-card-glow" aria-hidden="true" />
                <div className="accomplishment-header">
                  <span className="accomplishment-icon-box">
                    <IconComponent size={20} />
                  </span>
                  <span className="accomplishment-num">0{index + 1}</span>
                </div>

                <span className="accomplishment-category">{category}</span>
                <h3 className="accomplishment-title">{title}</h3>
                {desc && <p className="accomplishment-desc">{desc}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}