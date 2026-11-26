
export default function LoadingScreen({ message = 'Working…' }) {
  return (
    <div className="loading-screen" role="status" aria-live="polite" aria-label={message}>
      <div className="loading-card">
        <span className="loading-spinner" aria-hidden="true" />
        <p>{message}</p>
      </div>
    </div>
  );
}
