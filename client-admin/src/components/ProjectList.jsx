export default function ProjectList({ projects, onEdit, onDelete }) {
  return (
    <section className="panel">
      <p className="eyebrow">YOUR WORK</p>
      <h2>All projects</h2>
      {projects.map(project => (
        <div className="list-row" key={project.id}>
          <div><strong>{project.title}</strong><span>{project.slug} · {(project.tech_stack || []).join(', ')}</span></div>
          <div className="row-actions">
            <button className="quiet" onClick={() => onEdit(project)}>Edit</button>
            <button className="danger" onClick={() => onDelete(project.id)}>Delete</button>
          </div>
        </div>
      ))}
      {projects.length === 0 && <p className="muted">No projects published yet.</p>}
    </section>
  );
}
