const emptyCertification = { name: '', issuer: '', issue_year: '', credential_url: '' };

export default function CertificationEditor({ entries = [], onChange }) {
  function update(index, field, value) {
    onChange(entries.map((entry, itemIndex) => itemIndex === index ? { ...entry, [field]: value } : entry));
  }

  function add() {
    onChange([...entries, { ...emptyCertification }]);
  }

  function remove(index) {
    onChange(entries.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <section className="editor-section wide" aria-labelledby="certifications-heading">
      <div className="editor-section-heading">
        <div><h3 id="certifications-heading">Certifications</h3><p className="hint">Include the certificate name, issuing organization, year, and a verification link if available.</p></div>
        <button type="button" className="quiet" onClick={add}>+ Add certification</button>
      </div>
      <div className="entry-cards">
        {entries.map((entry, index) => (
          <fieldset className="entry-card" key={`certification-${index}`}>
            <legend>Certification {index + 1}</legend>
            <div className="entry-grid">
              <label>Certificate name<input value={entry.name || ''} placeholder="e.g. AWS Certified Developer" onChange={event => update(index, 'name', event.target.value)} /></label>
              <label>Issuing organization<input value={entry.issuer || ''} placeholder="e.g. Amazon Web Services" onChange={event => update(index, 'issuer', event.target.value)} /></label>
              <label>Issue year<input type="number" min="1950" max="2100" value={entry.issue_year || ''} placeholder="2025" onChange={event => update(index, 'issue_year', event.target.value)} /></label>
              <label>Credential URL<input type="url" value={entry.credential_url || ''} placeholder="https://…" onChange={event => update(index, 'credential_url', event.target.value)} onBlur={event => {
                const value = event.target.value.trim();
                if (value && !/^https?:\/\//i.test(value)) update(index, 'credential_url', `https://${value}`);
              }} /></label>
              <button type="button" className="row-remove" onClick={() => remove(index)} aria-label={`Remove certification ${index + 1}`}>Remove certification</button>
            </div>
          </fieldset>
        ))}
        {entries.length === 0 && <p className="empty-editor">No certifications added yet.</p>}
      </div>
    </section>
  );
}
