export default function MessageList({ messages, unreadCount, onMarkRead }) {
  return (
    <section className="panel">
      <p className="eyebrow">INBOUND</p>
      <h2>Messages <small>{unreadCount} unread</small></h2>
      {messages.map(message => (
        <article className={`message ${message.is_read ? '' : 'unread'}`} key={message.id}>
          <div className="message-head">
            <div><strong>{message.sender_name}</strong><a href={`mailto:${message.sender_email}`}>{message.sender_email}</a></div>
            <time>{new Date(message.created_at).toLocaleDateString()}</time>
          </div>
          {message.subject && <h3>{message.subject}</h3>}
          <p>{message.body}</p>
          {!message.is_read && <button className="quiet" onClick={() => onMarkRead(message.id)}>Mark as read</button>}
        </article>
      ))}
      {messages.length === 0 && <p className="muted">Your inbox is empty.</p>}
    </section>
  );
}
