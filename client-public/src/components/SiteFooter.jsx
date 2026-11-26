export default function SiteFooter({ name, showBackToTop = false }) {
  return (
    <footer className="site-footer portfolio-footer">
      <span>© {new Date().getFullYear()} {name || 'Your Name'}</span>
      {showBackToTop && <a href="/#top">Back to top ↑</a>}
    </footer>
  );
}
