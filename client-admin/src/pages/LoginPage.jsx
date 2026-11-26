import { useState } from 'react';
import StatusDialog from '../components/StatusDialog.jsx';

export default function LoginPage({ onLogin, busy, status, onDismissStatus }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const success = await onLogin({ email, password });
    if (success) setPassword('');
  }

  return (
    <main className="login-wrap">
      <div className="login-card">
        <p className="eyebrow">PORTFOLIO CMS</p>
        <h1>Good to see you.</h1>
        <p className="muted">Sign in to update your portfolio.</p>
        <form onSubmit={handleSubmit}>
          <label>Email<input type="email" value={email} onChange={event => setEmail(event.target.value)} autoComplete="username" required /></label>
          <label>Password<input type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" required /></label>
          <button disabled={busy}>{busy ? 'Signing in…' : 'Sign in ↗'}</button>
        </form>
      </div>
      <StatusDialog status={status} onClose={onDismissStatus} />
    </main>
  );
}
