import { useEffect, useRef } from 'react';
import './StatusDialog.css';

const dialogCopy = {
  success: { title: 'Done', icon: '✓' },
  error: { title: 'Could not complete', icon: '!' },
  info: { title: 'Notice', icon: 'i' }
};

export default function StatusDialog({ status, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    if (!status) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [status, onClose]);

  if (!status) return null;

  const copy = dialogCopy[status.type] || dialogCopy.info;

  return (
    <div className="status-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className={`status-dialog status-${status.type || 'info'}`} role="alertdialog" aria-modal="true" aria-labelledby="status-title" aria-describedby="status-message">
        <div className="status-icon" aria-hidden="true">{copy.icon}</div>
        <h2 id="status-title">{copy.title}</h2>
        <p id="status-message">{status.message}</p>
        <button ref={closeButton} className="status-close" onClick={onClose}>{status.type === 'info' ? 'Got it' : 'Okay'}</button>
      </section>
    </div>
  );
}
