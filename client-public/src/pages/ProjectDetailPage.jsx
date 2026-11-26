import '../project-detail-page.css';

function ProjectGallery({ project }) {
  const images = Array.isArray(project.images) && project.images.length
    ? project.images
    : project.image_url ? [{ url: project.image_url }] : [];

  if (!images.length) return <div className="project-detail-empty-image" aria-label="No project images">Project preview</div>;

  return (
    <div className={`project-detail-gallery ${images.length === 1 ? 'single' : ''}`}>
      {images.map((image, index) => (
        <figure key={image.public_id || image.url}>
          <img src={image.url} alt={`${project.title} — view ${index + 1}`} loading={index > 1 ? 'lazy' : 'eager'} />
          {images.length > 1 && <figcaption>View {String(index + 1).padStart(2, '0')}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export default function ProjectDetailPage({ project }) {
  if (!project) {
    return (
      <section className="project-not-found">
        <p className="eyebrow">PROJECT NOT FOUND</p>
        <h1>This project isn’t available.</h1>
        <p>It may have been removed or the link may be incorrect.</p>
        <a className="project-back-link" href="/projects">← Back to project archive</a>
      </section>
    );
  }

  const techStack = project.tech_stack || [];

  return (
    <article className="project-detail-page">
      <header className="project-detail-heading">
        <a className="project-back-link" href="/projects">← All projects</a>
        <div className="project-detail-title-row">
          <div>
            <p className="eyebrow">PROJECT DETAILS{project.featured ? ' / FEATURED WORK' : ''}</p>
            <h1>{project.title}</h1>
          </div>
          <div className="project-detail-actions">
            {project.live_url && <a className="project-primary-action" href={project.live_url} target="_blank" rel="noreferrer">Open live project <span aria-hidden="true">↗</span></a>}
            {project.github_url && <a className="project-secondary-action" href={project.github_url} target="_blank" rel="noreferrer">View source code <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
        <div className="project-detail-description">
          <p className="eyebrow">OVERVIEW</p>
          <p>{project.description}</p>
        </div>
        {techStack.length > 0 && <div className="project-detail-stack">
          <p className="eyebrow">BUILT WITH</p>
          <div className="tags">{techStack.map(tech => <span key={tech}>{tech}</span>)}</div>
        </div>}
      </header>
      <section className="project-detail-visuals" aria-label={`${project.title} images`}>
        <div className="project-detail-section-heading"><p className="eyebrow">VISUAL WALKTHROUGH</p><span>{String((project.images || (project.image_url ? [project.image_url] : [])).length).padStart(2, '0')} IMAGES</span></div>
        <ProjectGallery project={project} />
      </section>
      <div className="project-detail-bottom-link"><a className="project-back-link" href="/projects">← Back to project archive</a></div>
    </article>
  );
}
