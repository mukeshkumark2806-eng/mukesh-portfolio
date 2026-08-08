import SectionHeading from '../components/SectionHeading'
import { Target, Compass, Code2, CheckCircle2, Rocket } from 'lucide-react'

const processSteps = [
  {
    num: '01',
    icon: Target,
    title: 'Problem Analysis',
    description: 'Clarify core requirements, edge cases, system constraints, and target outcomes.',
  },
  {
    num: '02',
    icon: Compass,
    title: 'Architecture & Design',
    description: 'Sketch data flow, REST API contracts, database schemas, and AI pipeline models.',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Build & Integrate',
    description: 'Construct modular React components, Spring Boot services, and Python AI modules.',
  },
  {
    num: '04',
    icon: CheckCircle2,
    title: 'Verify & Optimize',
    description: 'Perform rigorous debugging, rate limit checks, security audits, and performance tuning.',
  },
  {
    num: '05',
    icon: Rocket,
    title: 'Deploy & Iterate',
    description: 'Ship to production (Vercel, Render, GitHub), monitor user feedback, and refine features.',
  },
]

export default function Process() {
  return (
    <section id="process" className="section section-alt section--process" data-reveal>
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Methodology"
          title="Engineering Process"
          subtitle="A systematic, battle-tested approach to delivering robust tech solutions."
        />

        <div className="process-timeline-wrapper">
          <div className="process-grid">
            {processSteps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.num} className="process-card">
                  <div className="process-card-glow" aria-hidden="true" />
                  <div className="process-card-header">
                    <span className="process-icon-wrapper">
                      <Icon size={20} />
                    </span>
                    <span className="process-num">{step.num}</span>
                  </div>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
