export default function ResumeImportReview({ profile, onApply, onDiscard }) {
  if (!profile) return null;

  const extractedCount = [
    profile.full_name,
    profile.headline,
    profile.bio,
    profile.skills?.length,
    Object.keys(profile.socials || {}).length,
    profile.education?.length,
    profile.certifications?.length
  ].filter(Boolean).length;

  return (
    <section className="panel resume-review" aria-labelledby="resume-review-heading">
      <div className="resume-review-heading">
        <div>
          <p className="eyebrow">RESUME IMPORT</p>
          <h2 id="resume-review-heading">Review extracted profile</h2>
          <p className="muted">AI found details in your PDF. Review the preview, then choose whether to apply them.</p>
        </div>
        <span className="resume-count">{extractedCount} sections found</span>
      </div>
      <div className="resume-review-grid">
        {profile.full_name && <article><strong>Name</strong><span>{profile.full_name}</span></article>}
        {profile.headline && <article><strong>Headline</strong><span>{profile.headline}</span></article>}
        {profile.bio && <article className="resume-review-wide"><strong>Bio</strong><span>{profile.bio}</span></article>}
        {profile.skills?.length > 0 && <article><strong>Skills</strong><span>{profile.skills.map(skill => skill.name).join(', ')}</span></article>}
        {Object.keys(profile.socials || {}).length > 0 && <article><strong>Social links</strong><span>{Object.keys(profile.socials).join(', ')}</span></article>}
        {profile.education?.length > 0 && <article><strong>Education</strong><span>{profile.education.map(item => item.qualification || item.institution).filter(Boolean).join(' · ')}</span></article>}
        {profile.certifications?.length > 0 && <article><strong>Certifications</strong><span>{profile.certifications.map(item => item.name).join(', ')}</span></article>}
      </div>
      <div className="resume-review-actions">
        <button type="button" className="profile-save-button" onClick={onApply}>Apply extracted details</button>
        <button type="button" className="quiet" onClick={onDiscard}>Discard draft</button>
      </div>
    </section>
  );
}
