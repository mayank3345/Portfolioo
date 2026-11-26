import EducationEditor from '../components/EducationEditor.jsx';

export default function EducationPage({ profile, setProfile, saveProfile, busy }) {
  return (
    <section className="panel profile-details-panel">
      <div className="profile-section-title">
        <p className="eyebrow">ACADEMIC BACKGROUND</p>
        <h2>Education</h2>
        <p className="muted">Manage post graduation, graduation, school, and other specialization details.</p>
      </div>
      <form className="editor profile-form grid grid-cols-1 gap-5 min-[761px]:grid-cols-2" onSubmit={saveProfile}>
        <EducationEditor
          entries={profile.education || []}
          onChange={education => setProfile(current => ({ ...current, education }))}
        />
        <div className="profile-save-row wide">
          <span className="hint">Changes appear on your public site after saving.</span>
          <button className="profile-save-button" disabled={busy}>{busy ? 'Saving…' : 'Save education'}</button>
        </div>
      </form>
    </section>
  );
}
