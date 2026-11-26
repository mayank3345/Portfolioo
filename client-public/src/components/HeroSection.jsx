export default function HeroSection({ profile, projectCount = 0 }) {
  const skillCount = (profile?.skills || []).filter(skill => skill.name).length;
  const initials = (profile?.full_name || 'Your Name').split(/\s+/).map(part => part[0]).slice(0, 2).join('').toUpperCase();

  return (
    <section className="home-hero" id="top">
      <div className="home-hero-copy">
        <p className="eyebrow"><span className="availability-dot" /> OPEN TO OPPORTUNITIES</p>
        <h1>{profile?.full_name || 'Your Name'}<span>{profile?.headline || 'Builds thoughtful digital experiences.'}</span></h1>
        <p className="intro">{profile?.bio || 'A little about you will appear here once your profile is set up in the admin dashboard.'}</p>
        <div className="home-hero-actions">
          <a className="button" href="/projects">Explore my work <span aria-hidden="true">↗</span></a>
          {profile?.resume_url && <a className="text-link" href={profile.resume_url} target="_blank" rel="noopener noreferrer">View resume ↗</a>}
        </div>
        <div className="home-stats" aria-label="Portfolio summary">
          <div><strong>{String(projectCount).padStart(2, '0')}</strong><span>PROJECTS</span></div>
          <div><strong>{String(skillCount).padStart(2, '0')}</strong><span>SKILLS</span></div>
          <div><strong>∞</strong><span>IDEAS TO BUILD</span></div>
        </div>
      </div>
      <div className="home-hero-art" aria-label={profile?.avatar_url ? `${profile.full_name || 'Profile'} portrait` : 'Portfolio introduction'}>
        {profile?.avatar_url
          ? <img src={profile.avatar_url} alt={profile.full_name || 'Profile portrait'} />
          : <div className="hero-monogram" aria-hidden="true">{initials}</div>}
        <div className="hero-note"><span>✳</span><div><strong>Thoughtful by design</strong><small>Curiosity, craft &amp; code</small></div></div>
        <span className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <span className="hero-orbit hero-orbit-two" aria-hidden="true" />
      </div>
    </section>
  );
}
