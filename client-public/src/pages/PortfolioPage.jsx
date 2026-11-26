import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import HomePage from './HomePage.jsx';
import ProjectsPage from './ProjectsPage.jsx';
import EducationPage from './EducationPage.jsx';
import CertificationsPage from './CertificationsPage.jsx';
import ContactPage from './ContactPage.jsx';
import ProjectDetailPage from './ProjectDetailPage.jsx';

const pages = {
  '/': HomePage,
  '/projects': ProjectsPage,
  '/education': EducationPage,
  '/certifications': CertificationsPage,
  '/contact': ContactPage
};

export default function PortfolioPage({ profile, projects, status }) {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  const isProjectDetail = currentPath.startsWith('/projects/');
  let project = null;
  if (isProjectDetail) {
    try {
      const slug = decodeURIComponent(currentPath.slice('/projects/'.length));
      project = projects.find(item => item.slug === slug) || null;
    } catch { /* Keep the not-found view for malformed project URLs. */ }
  }
  const Page = isProjectDetail ? ProjectDetailPage : pages[currentPath] || HomePage;

  return (
    <main id="top">
      <SiteHeader />
      {status && <p className="muted" role="status">{status}</p>}
      <Page profile={profile} projects={projects} project={project} />
      <SiteFooter
        name={profile?.full_name}
        showBackToTop={currentPath === '/'}
      />
    </main>
  );
}
