const levels = [
  ['post_graduation', 'Post graduation'],
  ['graduation', 'Graduation'],
  ['class_12', 'Class 12'],
  ['class_10', 'Class 10'],
  ['specialization', 'Other specialization']
];

const emptyEducation = { level: 'post_graduation', qualification: '', institution: '', specialization: '', completion_year: '', grade: '' };

export default function EducationEditor({ entries = [], onChange }) {
  function update(index, field, value) {
    onChange(entries.map((entry, itemIndex) => itemIndex === index ? { ...entry, [field]: value } : entry));
  }

  function add() {
    onChange([...entries, { ...emptyEducation }]);
  }

  function remove(index) {
    onChange(entries.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <section className="editor-section wide" aria-labelledby="education-heading">
      <div className="editor-section-heading">
        <div><h3 id="education-heading">Education</h3><p className="hint">Add post graduation, graduation, school, or other specialization details.</p></div>
        <button type="button" className="quiet" onClick={add}>+ Add education</button>
      </div>
      <div className="entry-cards">
        {entries.map((entry, index) => (
          <fieldset className="entry-card" key={`education-${index}`}>
            <legend>{levels.find(([value]) => value === entry.level)?.[1] || 'Education'} {index + 1}</legend>
            <div className="entry-grid">
              <label>Education level<select value={entry.level || 'specialization'} onChange={event => update(index, 'level', event.target.value)}>{levels.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
              <label>Qualification<input value={entry.qualification || ''} placeholder="e.g. B.Tech, Higher Secondary" onChange={event => update(index, 'qualification', event.target.value)} /></label>
              <label>Institution<input value={entry.institution || ''} placeholder="School, college, or university" onChange={event => update(index, 'institution', event.target.value)} /></label>
              <label>Field / specialization<input value={entry.specialization || ''} placeholder="e.g. Computer Science" onChange={event => update(index, 'specialization', event.target.value)} /></label>
              <label>Completion year<input type="number" min="1950" max="2100" value={entry.completion_year || ''} placeholder="2025" onChange={event => update(index, 'completion_year', event.target.value)} /></label>
              <label>Grade / result<input value={entry.grade || ''} placeholder="Optional" onChange={event => update(index, 'grade', event.target.value)} /></label>
              <button type="button" className="row-remove" onClick={() => remove(index)} aria-label={`Remove education entry ${index + 1}`}>Remove education</button>
            </div>
          </fieldset>
        ))}
        {entries.length === 0 && <p className="empty-editor">No education details added yet.</p>}
      </div>
    </section>
  );
}
