export default function EducationCard({ item }) {
  return (
    <div className="education-card">
      <h3 className="education-degree">{item.degree}</h3>
      <p className="education-college">{item.college}</p>
      <p className="education-detail">{item.year}</p>
      <p className="education-detail">{item.graduation}</p>
      <p className="education-detail">{item.cgpa}</p>
    </div>
  )
}