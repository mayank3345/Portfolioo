import HeroSection from '../components/HeroSection.jsx';
import AboutSection from '../components/AboutSection.jsx';
import AssistantSection from '../components/AssistantSection.jsx';
import '../home.css';

export default function HomePage({ profile, projects = [] }) {
  return (
    <div className="home-page">
      <HeroSection profile={profile} projectCount={projects.length} />
      <AboutSection profile={profile} />
      <AssistantSection />
    </div>
  );
}
