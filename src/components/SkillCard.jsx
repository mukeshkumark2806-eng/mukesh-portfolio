export default function SkillCard({ category, skills }) {
  return (
    <div className="skill-card">
      <h3 className="skill-category">{category}</h3>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill} className="skill-tag">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}