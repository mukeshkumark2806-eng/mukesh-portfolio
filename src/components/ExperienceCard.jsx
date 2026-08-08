export default function ExperienceCard({ item }) {
  return (
    <div className="experience-card">
      <h3 className="experience-role">{item.role}</h3>
      <ul className="experience-list">
        {item.description.map((point, index) => (
          <li key={index} className="experience-detail">
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}