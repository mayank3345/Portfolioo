export default function SiteHeader() {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  const linkProps = path => currentPath === path ? { 'aria-current': 'page' } : {};

  return (
    <header className="site-header flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <a className="wordmark" href="/">PORTFOLIO<span className="text-portfolio-ink/50"> / 2026</span></a>
      <nav className="flex flex-wrap items-center gap-4 text-[13px] sm:gap-8 max-[700px]:w-full max-[700px]:flex-nowrap max-[700px]:justify-start max-[700px]:gap-[18px] max-[700px]:overflow-x-auto max-[700px]:whitespace-nowrap max-[700px]:py-0.5 max-[700px]:pb-1.5 max-[700px]:text-xs" aria-label="Main navigation">
        <a href="/projects" {...linkProps('/projects')}>Projects</a>
        <a href="/education" {...linkProps('/education')}>Education</a>
        <a href="/certifications" {...linkProps('/certifications')}>Certifications</a>
        <a href="/contact" {...linkProps('/contact')}>Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
