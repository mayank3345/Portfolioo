import './ProfileForm.css';
import { normalizeSocialLinks, SOCIAL_PLATFORMS } from '../constants/socialPlatforms.js';

export default function ProfileForm({ profile, setProfile, onSave, onUpload, busy }) {
  function update(field, value) {
    setProfile(current => ({ ...current, [field]: value }));
  }

  function updateSkill(index, field, value) {
    const skills = [...(profile.skills || [])];
    skills[index] = { ...skills[index], [field]: value };
    update('skills', skills);
  }

  function removeSkill(index) {
    update('skills', (profile.skills || []).filter((_, itemIndex) => itemIndex !== index));
  }

  function addSkill() {
    update('skills', [...(profile.skills || []), { name: '' }]);
  }

  function updateSocial(index, field, value) {
    const entries = Object.entries(profile.socials || {});
    const [currentPlatform, currentUrl] = entries[index] || ['', ''];
    entries[index] = field === 'platform' ? [value, currentUrl] : [currentPlatform, value];
    update('socials', Object.fromEntries(entries));
  }

  function removeSocial(index) {
    update('socials', Object.fromEntries(Object.entries(profile.socials || {}).filter((_, itemIndex) => itemIndex !== index)));
  }

  function addSocial() {
    const links = normalizeSocialLinks(profile.socials);
    const platform = SOCIAL_PLATFORMS.find(item => !Object.hasOwn(links, item));
    if (!platform) return;
    links[platform] = '';
    update('socials', links);
  }

  return (
    <form className="editor profile-form grid grid-cols-1 gap-5 min-[761px]:grid-cols-2" onSubmit={onSave}>
      <section className="editor-section wide profile-resume-import" aria-labelledby="resume-import-heading">
        <div className="editor-section-heading">
          <div><h3 id="resume-import-heading">Start with your resume</h3><p className="hint">Upload a text-based PDF to fill in profile details automatically.</p></div>
        </div>
        <div className="asset-card resume-import-card">
          <span className="asset-card-heading"><span className="asset-icon">↧</span><span><strong>Upload resume &amp; autofill</strong><small>Text-based PDF only · max 4 MB</small></span></span>
          {profile.resume_url ? <a className="file-link" href={profile.resume_url} target="_blank" rel="noopener noreferrer">View current resume ↗</a> : <span className="asset-placeholder">No resume uploaded yet</span>}
          <small className="asset-privacy-note">Text from the PDF is sent to your configured Groq service to extract profile details. Review the draft before applying it.</small>
          <label className="resume-file-picker">Choose a PDF resume<input type="file" accept="application/pdf,.pdf" disabled={busy} onChange={event => onUpload(event.target.files?.[0], 'resume')} /></label>
        </div>
      </section>
      <label>Full name<input required value={profile.full_name} onChange={event => update('full_name', event.target.value)} /></label>
      <label>Headline<input value={profile.headline} onChange={event => update('headline', event.target.value)} /></label>
      <label className="wide">Bio<textarea rows="5" value={profile.bio} onChange={event => update('bio', event.target.value)} /></label>
      <section className="profile-assets editor-section wide" aria-labelledby="profile-assets-heading">
        <div className="editor-section-heading">
          <div><h3 id="profile-assets-heading">Profile photo</h3><p className="hint">Upload the photo shown on your public page.</p></div>
        </div>
        <div className="asset-grid">
          <label className="asset-card">
            <span className="asset-card-heading"><span className="asset-icon">◎</span><span><strong>Profile photo</strong><small>JPG, PNG, WEBP, or GIF · max 4 MB</small></span></span>
            {profile.avatar_url ? <img className="profile-image-preview" src={profile.avatar_url} alt="Current profile" /> : <span className="asset-placeholder">Your photo preview will appear here</span>}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={busy} onChange={event => onUpload(event.target.files?.[0], 'image')} />
          </label>
        </div>
      </section>
      <section className="editor-section wide" aria-labelledby="skills-heading">
        <div className="editor-section-heading"><div><h3 id="skills-heading">Skills</h3><p className="hint">Add the skills you want to feature on your portfolio.</p></div><button type="button" className="quiet" onClick={addSkill}>+ Add skill</button></div>
        <div className="editable-rows skills-editor-list">
          {(profile.skills || []).map((skill, index) => (
            <div className="editable-row skill-row" key={`skill-${index}`}>
              <input aria-label={`Skill ${index + 1}`} value={skill.name || ''} placeholder="e.g. React" onChange={event => updateSkill(index, 'name', event.target.value)} />
              <button type="button" className="row-remove row-remove-icon" aria-label={`Remove ${skill.name || 'skill'}`} title="Remove skill" onClick={() => removeSkill(index)}>×</button>
            </div>
          ))}
          {(profile.skills || []).length === 0 && <p className="empty-editor">No skills added yet.</p>}
        </div>
      </section>
      <section className="editor-section wide" aria-labelledby="socials-heading">
        <div className="editor-section-heading"><div><h3 id="socials-heading">Social links</h3><p className="hint">Add profile URLs for networks you want to show on your site.</p></div><button type="button" className="quiet" disabled={Object.keys(normalizeSocialLinks(profile.socials)).length >= SOCIAL_PLATFORMS.length} onClick={addSocial}>+ Add link</button></div>
        <div className="editable-rows">
          {Object.entries(normalizeSocialLinks(profile.socials)).map(([platform, url], index, rows) => (
            <div className="editable-row social-row" key={`social-${index}`}>
              <label>Platform<select value={platform} onChange={event => updateSocial(index, 'platform', event.target.value)}>
                {SOCIAL_PLATFORMS.map(option => <option key={option} value={option} disabled={rows.some(([usedPlatform], rowIndex) => rowIndex !== index && usedPlatform === option)}>{option}</option>)}
              </select></label>
              <label>Profile URL<input type="url" inputMode="url" required={Boolean(platform.trim())} value={url || ''} placeholder="https://…" onChange={event => updateSocial(index, 'url', event.target.value)} onBlur={event => {
                const value = event.target.value.trim();
                if (value && !/^https?:\/\//i.test(value)) updateSocial(index, 'url', `https://${value}`);
              }} /></label>
              <button type="button" className="row-remove" aria-label={`Remove ${platform || 'social link'}`} onClick={() => removeSocial(index)}>Remove</button>
            </div>
          ))}
          {Object.keys(profile.socials || {}).length === 0 && <p className="empty-editor">No social links added yet.</p>}
        </div>
      </section>
      <div className="profile-save-row wide">
        <span className="hint">Uploaded files and edits take effect after saving.</span>
        <button className="profile-save-button" disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button>
      </div>
    </form>
  );
}
