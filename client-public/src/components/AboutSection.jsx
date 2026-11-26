import '../profile.css';

export default function AboutSection({ profile }) {
  return (
    <section id="about" className="section about">
      <div>
        <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
        {profile?.avatar_url && <img className="profile-avatar" src={profile.avatar_url} alt={profile.full_name || 'Profile'} />}
        <h2>Curious by nature.<br />Careful by craft.</h2>
      </div>
      <div>
        <p>{profile?.bio || 'I enjoy turning useful ideas into clear, reliable products. Add your story from the admin dashboard.'}</p>
        <div className="tags skill-tags">{(profile?.skills || []).filter(skill => skill.name).map((skill, index) => <span key={`${skill.name}-${index}`}>{skill.name}</span>)}</div>
        {profile?.resume_url && <a className="resume-link" href={profile.resume_url} target="_blank" rel="noopener noreferrer">View resume ↗</a>}
      </div>
    </section>
  );
}
