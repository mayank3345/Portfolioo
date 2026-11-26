import { useEffect, useState } from 'react';
import { getPortfolio } from './services/portfolioApi.js';
import PortfolioPage from './pages/PortfolioPage.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getPortfolio()
      .then(({ profile: nextProfile, projects: nextProjects }) => {
        setProfile(nextProfile);
        setProjects(nextProjects);
      })
      .catch(() => setStatus('Could not reach the portfolio API. Check VITE_API_URL.'))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <>
      <PortfolioPage profile={profile} projects={projects} status={status} />
      <LoadingScreen active={isLoading} message="Loading portfolio…" />
    </>
  );
}
