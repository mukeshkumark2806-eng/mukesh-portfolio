import { GraduationCap, MapPin, Calendar, Award, BookOpen } from 'lucide-react'

export default function EducationCard({ item }) {
  return (
    <article className="education-card">
      <div className="education-card-glow" aria-hidden="true" />
      <div className="education-header">
        <div className="education-badge-icon">
          <GraduationCap size={26} />
        </div>
        <div className="education-titles">
          <span className="education-year">{item.year}</span>
          <h3 className="education-degree">{item.degree}</h3>
          <p className="education-college">{item.college}</p>
        </div>
      </div>

      <div className="education-stats-bar">
        <div className="edu-stat-item">
          <Award size={16} className="edu-stat-icon" />
          <div>
            <span className="edu-stat-label">Performance</span>
            <strong className="edu-stat-val">{item.cgpa}</strong>
          </div>
        </div>

        <div className="edu-stat-item">
          <Calendar size={16} className="edu-stat-icon" />
          <div>
            <span className="edu-stat-label">Timeline</span>
            <strong className="edu-stat-val">{item.graduation}</strong>
          </div>
        </div>

        {item.location && (
          <div className="edu-stat-item">
            <MapPin size={16} className="edu-stat-icon" />
            <div>
              <span className="edu-stat-label">Location</span>
              <strong className="edu-stat-val">{item.location}</strong>
            </div>
          </div>
        )}
      </div>

      {item.coursework && item.coursework.length > 0 && (
        <div className="education-coursework">
          <h4 className="coursework-title">
            <BookOpen size={14} /> Core Academic Coursework:
          </h4>
          <div className="coursework-tags">
            {item.coursework.map((course) => (
              <span key={course} className="course-tag">
                {course}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}