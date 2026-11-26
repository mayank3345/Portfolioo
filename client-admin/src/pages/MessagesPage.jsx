import MessageList from '../components/MessageList.jsx';

export default function MessagesPage({ messages, markRead }) {
  const unreadCount = messages.filter(message => !message.is_read).length;
  return <MessageList messages={messages} unreadCount={unreadCount} onMarkRead={markRead} />;
}
