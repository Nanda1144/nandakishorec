export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  className = "",
}) {
  return (
    <div
      className={`section-head ${center ? "section-head--center" : ""} ${className}`.trim()}
      data-reveal
    >
      {eyebrow ? (
        <span className={`eyebrow ${center ? "eyebrow--center" : ""}`.trim()}>{eyebrow}</span>
      ) : null}
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-sub">{description}</p> : null}
    </div>
  );
}
