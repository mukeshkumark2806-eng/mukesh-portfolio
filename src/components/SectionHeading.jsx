export default function SectionHeading({ eyebrow, title, subtitle, index }) {
  return (
    <div className="section-heading">
      {eyebrow && (
        <p className="section-eyebrow">
          {index && (
            <span className="section-index" aria-hidden="true">
              {index} /
            </span>
          )}
          {eyebrow}
        </p>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}
