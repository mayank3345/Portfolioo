import CertificationsSection from '../components/CertificationsSection.jsx';

export default function CertificationsPage({ profile }) {
  return <CertificationsSection certifications={profile?.certifications || []} />;
}
