import CertificationEditor from '../components/CertificationEditor.jsx';

export default function CertificationsPage({ profile, setProfile, saveProfile, busy }) {
  return (
    <section className="panel profile-details-panel">
      <div className="profile-section-title">
        <p className="eyebrow">PROFESSIONAL DEVELOPMENT</p>
        <h2>Certifications</h2>
        <p className="muted">Manage certificates and optional verification links shown on your public site.</p>
      </div>
      <form className="editor profile-form grid grid-cols-1 gap-5 min-[761px]:grid-cols-2" onSubmit={saveProfile}>
        <CertificationEditor
          entries={profile.certifications || []}
          onChange={certifications => setProfile(current => ({ ...current, certifications }))}
        />
        <div className="profile-save-row wide">
          <span className="hint">Changes appear on your public site after saving.</span>
          <button className="profile-save-button" disabled={busy}>{busy ? 'Saving…' : 'Save certifications'}</button>
        </div>
      </form>
    </section>
  );
}
