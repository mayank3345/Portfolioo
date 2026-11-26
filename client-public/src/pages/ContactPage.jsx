import ContactSection from '../components/ContactSection.jsx';
import '../contact-page.css';

export default function ContactPage({ profile }) {
  return (
    <div className="contact-page">
      <ContactSection profile={profile} />
    </div>
  );
}
