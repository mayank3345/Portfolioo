const levelLabels = {
  post_graduation: 'Post graduation',
  graduation: 'Graduation',
  class_12: 'Class 12',
  class_10: 'Class 10',
  specialization: 'Other specialization'
};

export default function EducationSection({ education = [] }) {
  const order = ['post_graduation', 'graduation', 'class_12', 'class_10', 'specialization'];
  const rank = level => {
    const index = order.indexOf(level);
    return index < 0 ? order.length : index;
  };
  const entries = education
    .filter(item => item.qualification || item.institution || item.specialization)
    .slice()
    .sort((a, b) => rank(a.level) - rank(b.level));

  return (
    <section className="section credentials-section education-section" id="education">
      <div className="section-heading education-heading">
        <div><p className="eyebrow">03 / EDUCATION</p><p className="education-subtitle">Academic background and learning journey.</p></div>
        <h2>Education</h2>
      </div>
      {entries.length === 0 ? <p className="muted">Education details will appear here when added to the CMS.</p> : <div className="credential-list">
        {entries.map((entry, index) => (
          <article className="credential-card" key={`${entry.level}-${entry.qualification}-${index}`}>
            <div className="credential-heading">
              <p className="credential-type">{levelLabels[entry.level] || 'Education'}</p>
              {entry.completion_year && <span>{entry.completion_year}</span>}
            </div>
            {entry.qualification && <h3>{entry.qualification}</h3>}
            {entry.institution && <p className="credential-issuer">{entry.institution}</p>}
            {entry.specialization && <p className="credential-detail">{entry.specialization}</p>}
            {entry.grade && <p className="credential-detail">{entry.grade}</p>}
          </article>
        ))}
      </div>}
    </section>
  );
}
