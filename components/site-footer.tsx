import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="wordmark" href="/">
        <span className="wordmark-mark">S+D</span>
        <span>Silly Dummy</span>
      </Link>
      <p>Made together, wherever we are.</p>
      <p>© 2026</p>
    </footer>
  );
}
