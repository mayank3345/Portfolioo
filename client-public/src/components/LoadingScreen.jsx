
export default function LoadingScreen({ active, message = 'Working…' }) {
  if (!active) return null;
  return (
    <div className="public-loading-screen" role="status" aria-live="polite" aria-label={message}>
      <div className="public-loading-card">
        <span className="public-loading-spinner" aria-hidden="true" />
        <p>{message}</p>
      </div>
    </div>
  );
}
