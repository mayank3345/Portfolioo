import StatusDialog from './StatusDialog.jsx';

const navigation = [
  ['overview', '◫', 'Overview'], ['profile', '◎', 'Profile'],
  ['projects', '▤', 'Projects'], ['education', '⌂', 'Education'],
  ['certifications', '✦', 'Certifications'], ['messages', '✉', 'Messages']
];

export default function DashboardLayout({ activeTab, onNavigate, onLogout, onRefresh, status, onDismissStatus, children, unreadCount = 0 }) {
  return (
    <div className="shell grid grid-cols-1 min-[761px]:grid-cols-[235px_minmax(0,1fr)]">
      <aside>
        <a className="brand" href="#">P<span className="text-admin-sage">.</span></a>
        <div className="side-label">WORKSPACE</div>
        {navigation.map(([key, icon, label]) => (
          <button className={`nav-item ${activeTab === key ? 'active' : ''}`} key={key} onClick={() => onNavigate(key)}>
            <span>{icon}</span>{label}
            {key === 'messages' && unreadCount > 0 && <i>{unreadCount}</i>}
          </button>
        ))}
        <div className="side-bottom">
          <a href={import.meta.env.VITE_PUBLIC_URL || '#'} target="_blank" rel="noreferrer">View portfolio ↗</a>
          <button onClick={onLogout}>Sign out</button>
        </div>
      </aside>
      <main className="content mx-auto w-full max-w-[1100px]">
        <header>
          <div><p className="eyebrow">YOUR PORTFOLIO / CMS</p><h1>{activeTab[0].toUpperCase() + activeTab.slice(1)}</h1></div>
          <button className="refresh" onClick={onRefresh}>↻ Refresh</button>
        </header>
        {children}
      </main>
      <StatusDialog status={status} onClose={onDismissStatus} />
    </div>
  );
}

