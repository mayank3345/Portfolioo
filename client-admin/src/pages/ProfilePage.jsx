import '../profile.css';
import ProfileForm from '../components/ProfileForm.jsx';
import ResumeImportReview from '../components/ResumeImportReview.jsx';

export default function ProfilePage(props) {
  return (
    <>
      <section className="panel ai-suggestions">
        <div className="profile-ai-copy">
          <p className="eyebrow">AI WRITING ASSISTANT</p>
          <h2>Profile suggestions</h2>
          <p className="muted">Get a draft headline and bio based only on the details you provide. Review it before applying.</p>
        </div>
        <button className="profile-ai-button" type="button" disabled={props.busy} onClick={props.suggestProfile}>
          {props.busy ? 'Working…' : '✦ Suggest headline & bio'}
        </button>
        {props.profileSuggestions && (
          <div className="suggestion-preview">
            <div className="suggestion-copy">
              <p><strong>Suggested headline</strong><span>{props.profileSuggestions.headline}</span></p>
              <p><strong>Suggested bio</strong><span>{props.profileSuggestions.bio}</span></p>
            </div>
            <button type="button" onClick={props.applyProfileSuggestions}>Use these suggestions</button>
          </div>
        )}
      </section>
      <ResumeImportReview
        profile={props.resumeSuggestions}
        onApply={props.applyResumeSuggestions}
        onDiscard={props.discardResumeSuggestions}
      />
      <section className="panel profile-details-panel">
        <div className="profile-section-title">
          <p className="eyebrow">PUBLIC PROFILE</p>
          <h2>Profile details</h2>
          <p className="muted">Manage the information, education, and credentials shown on your portfolio.</p>
        </div>
        <ProfileForm {...props} onSave={props.saveProfile} onUpload={props.uploadProfileAsset} />
      </section>
    </>
  );
}
