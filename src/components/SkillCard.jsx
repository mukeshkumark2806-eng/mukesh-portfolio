import { useRef } from 'react'
import { Code2, Globe, Server, Cpu, Database, Wrench, Sparkles } from 'lucide-react'

const categoryIcons = {
  Programming: Code2,
  'Web Development': Globe,
  Backend: Server,
  'AI/ML': Cpu,
  Database: Database,
  Other: Wrench,
}

export default function SkillCard({ category, skills, index }) {
  const cardRef = useRef(null)
  const IconComponent = categoryIcons[category] || Sparkles

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6

    cardRef.current.style.setProperty('--mx', `${x}px`)
    cardRef.current.style.setProperty('--my', `${y}px`)
    cardRef.current.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`)
    cardRef.current.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`)
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--rx', '0deg')
    cardRef.current.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={cardRef}
      className="skill-card"
      style={{ '--i': index }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="skill-card-glow" aria-hidden="true" />
      <div className="skill-card-header">
        <span className="skill-icon-wrapper">
          <IconComponent size={20} className="skill-icon" />
        </span>
        <h3 className="skill-category">{category}</h3>
        <span className="skill-num">0{index}</span>
      </div>

      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill} className="skill-tag">
            <span className="skill-tag-dot" aria-hidden="true" />
            <span className="skill-tag-text">{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}