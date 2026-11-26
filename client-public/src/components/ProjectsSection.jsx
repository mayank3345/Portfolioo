import '../project-gallery.css';

function ProjectCard({ project, detailed = false }) {
  const images = Array.isArray(project.images) && project.images.length
    ? project.images
    : project.image_url ? [{ url: project.image_url }] : [];
  const techStack = project.tech_stack || [];
  const primaryUrl = project.live_url || project.github_url;

  return (
    <article className={`project ${detailed ? 'project-detailed' : ''}`}>
      <div className={`project-image ${images.length > 1 ? 'has-gallery' : ''}`}>
        {images.length > 0 ? (
          <div className={`project-gallery ${images.length === 1 ? 'single-image' : ''} ${images.length >= 3 ? 'multiple-images' : ''}`}>
            {images.map((image, index) => <img src={image.url} alt={`${project.title} image ${index + 1}`} key={image.public_id || image.url} />)}
          </div>
        ) : <span>↗</span>}
        {detailed && project.featured && <span className="project-featured-badge">Featured</span>}
      </div>
      <div className="project-meta">
        <div><h3><a className="project-title-link" href={`/projects/${encodeURIComponent(project.slug)}`}>{project.title}</a></h3><p>{project.description}</p></div>
        {!detailed && primaryUrl && <a href={primaryUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>↗</a>}
      </div>
      <div className="tags">{techStack.map(tag => <span key={tag}>{tag}</span>)}</div>
      {detailed && <div className="project-detail-footer">
        <span className="project-image-count">{images.length ? `${images.length} ${images.length === 1 ? 'image' : 'images'}` : 'Project overview'}</span>
        <div className="project-actions">
          <a className="project-read-link" href={`/projects/${encodeURIComponent(project.slug)}`}>Project details <span aria-hidden="true">→</span></a>
          {project.live_url && <a href={project.live_url} target="_blank" rel="noreferrer">Live preview <span aria-hidden="true">↗</span></a>}
          {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>}
        </div>
      </div>}
    </article>
  );
}

export default function ProjectsSection({ projects = [], detailed = false }) {
  return (
    <section id="work" className={`section ${detailed ? 'projects-archive' : ''}`}>
      <div className="section-heading"><p className="eyebrow">{detailed ? 'THE FULL COLLECTION' : '01 / SELECTED WORK'}</p><h2>{detailed ? 'Project archive' : 'Projects'}</h2></div>
      <div className="projects">
        {projects.map(project => <ProjectCard project={project} detailed={detailed} key={project.id} />)}
        {projects.length === 0 && <p className="muted">Projects will appear here when published.</p>}
      </div>
    </section>
  );
}
