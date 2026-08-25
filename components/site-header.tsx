import Link from 'next/link';

export function SiteHeader() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Silly Dummy, home">
        <span className="wordmark-mark">S+D</span>
        <span>Silly Dummy</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/notes">Notes</Link>
        <Link href="/photos">Photos</Link>
      </nav>
      <span className="edition">{currentDate}</span>
    </header>
  );
}
