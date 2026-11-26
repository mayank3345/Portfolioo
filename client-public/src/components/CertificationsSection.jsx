export default function CertificationsSection({ certifications = [] }) {
  const entries = certifications.filter(item => item.name);

  return (
    <section className="section credentials-section certifications-section" id="certifications">
      <div className="section-heading"><p className="eyebrow">04 / CONTINUING EDUCATION</p><h2>Certifications</h2></div>
      {entries.length === 0 ? <p className="muted">Certifications will appear here when added to the CMS.</p> : <div className="credential-list">
        {entries.map((entry, index) => (
          <article className="credential-card" key={`${entry.name}-${index}`}>
            <div className="credential-heading">
              <p className="credential-type">Certification</p>
              {entry.issue_year && <span>{entry.issue_year}</span>}
            </div>
            <h3>{entry.name}</h3>
            {entry.issuer && <p className="credential-issuer">{entry.issuer}</p>}
            {entry.credential_url && <a className="credential-link" href={entry.credential_url} target="_blank" rel="noreferrer">View credential ↗</a>}
          </article>
        ))}
      </div>}
    </section>
  );
}
