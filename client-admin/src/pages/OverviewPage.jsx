export default function OverviewPage({ profile, projects, messages, resetDraft, startEdit, onNavigate }) {
  const unread = messages.filter(message => !message.is_read).length;

  return (
    <>
      <div className="welcome">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h2>{profile.full_name ? `Welcome back, ${profile.full_name.split(' ')[0]}.` : 'Welcome to your workspace.'}</h2>
          <p>Keep your portfolio fresh and ready to share.</p>
        </div>
        <button onClick={() => onNavigate('profile')}>Edit profile ↗</button>
      </div>
      <div className="stats">
        <article><span>Published projects</span><strong>{projects.length}</strong></article>
        <article><span>Inbox messages</span><strong>{messages.length}</strong></article>
        <article><span>Unread messages</span><strong>{unread}</strong></article>
      </div>
      <section className="panel">
        <div className="panel-title">
          <div><p className="eyebrow">RECENT WORK</p><h2>Projects</h2></div>
          <button className="quiet" onClick={() => { resetDraft(); onNavigate('projects'); }}>+ Add project</button>
        </div>
        {projects.slice(0, 4).map(project => (
          <div className="list-row" key={project.id}>
            <div><strong>{project.title}</strong><span>{project.slug}</span></div>
            <button className="quiet" onClick={() => { startEdit(project); onNavigate('projects'); }}>Edit ↗</button>
          </div>
        ))}
        {projects.length === 0 && <p className="muted">No projects yet. Add your first one to get started.</p>}
      </section>
    </>
  );
}
