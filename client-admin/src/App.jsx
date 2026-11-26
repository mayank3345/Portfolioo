import { useState } from 'react';
import useAdminDashboard from './hooks/useAdminDashboard.js';
import LoginPage from './pages/LoginPage.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import MessagesPage from './pages/MessagesPage.jsx';
import EducationPage from './pages/EducationPage.jsx';
import CertificationsPage from './pages/CertificationsPage.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

export default function App() {
  const dashboard = useAdminDashboard();
  const [tab, setTab] = useState('overview');

  if (!dashboard.token) {
    return <>
      <LoginPage onLogin={dashboard.login} busy={dashboard.busy} status={dashboard.status} onDismissStatus={dashboard.clearStatus} />
      {dashboard.busy && <LoadingScreen message={dashboard.busyMessage} />}
    </>;
  }

  const pages = {
    overview: <OverviewPage {...dashboard} onNavigate={setTab} />,
    profile: <ProfilePage {...dashboard} />,
    projects: <ProjectsPage {...dashboard} />,
    education: <EducationPage {...dashboard} />,
    certifications: <CertificationsPage {...dashboard} />,
    messages: <MessagesPage {...dashboard} />
  };

  return <>
    <DashboardLayout
      activeTab={tab}
      onNavigate={setTab}
      onLogout={dashboard.logout}
      onRefresh={dashboard.load}
      unreadCount={dashboard.messages.filter(message => !message.is_read).length}
      status={dashboard.status}
      onDismissStatus={dashboard.clearStatus}
    >
      {pages[tab]}
    </DashboardLayout>
    {dashboard.busy && <LoadingScreen message={dashboard.busyMessage} />}
  </>;
}
