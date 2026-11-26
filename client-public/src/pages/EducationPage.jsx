import EducationSection from '../components/EducationSection.jsx';

export default function EducationPage({ profile }) {
  return <EducationSection education={profile?.education || []} />;
}
