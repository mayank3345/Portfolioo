import ProjectsSection from '../components/ProjectsSection.jsx';
import '../projects-page.css';

export default function ProjectsPage({ projects = [] }) {
  const technologyCount = new Set(projects.flatMap(project => project.tech_stack || [])).size;

  return (
    <div className="projects-page">
      <section className="projects-intro grid grid-cols-1 items-center gap-5 min-[761px]:gap-[clamp(30px,6vw,84px)] min-[761px]:grid-cols-[minmax(0,1.12fr)_minmax(280px,.88fr)]">
        <div className="projects-intro-copy-block">
          <p className="eyebrow"><span className="projects-intro-dot" /> WORK / SELECTED PROJECTS</p>
          <h1>Ideas turned into<br /><span>useful experiences.</span></h1>
          <p className="projects-intro-copy">Explore the projects, tools, and decisions behind the work. Open a project for its full overview, images, and links.</p>
          <a className="projects-intro-cta" href="#work">Browse the archive <span aria-hidden="true">↓</span></a>
        </div>
        <div className="projects-intro-art" aria-label="Project archive summary">
          <div className="projects-intro-orbit projects-intro-orbit-one" aria-hidden="true" />
          <div className="projects-intro-orbit projects-intro-orbit-two" aria-hidden="true" />
          <div className="projects-summary-card">
            <div className="projects-summary-top"><span className="projects-summary-icon" aria-hidden="true">✳</span><span>WORK INDEX <i> / 01</i></span></div>
            <div className="projects-summary-grid">
              <div><strong>{String(projects.length).padStart(2, '0')}</strong><span>PROJECTS</span></div>
              <div><strong>{String(technologyCount).padStart(2, '0')}</strong><span>TECHNOLOGIES</span></div>
            </div>
            <div className="projects-summary-footer"><span>Ideas</span><b>→</b><span>Builds</span><b>→</b><span>Outcomes</span></div>
          </div>
        </div>
      </section>
      <ProjectsSection projects={projects} detailed />
    </div>
  );
}
