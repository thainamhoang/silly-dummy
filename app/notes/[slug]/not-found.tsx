import Link from 'next/link';

export default function NoteNotFound() {
  return (
    <main className="note-detail-page">
      <div className="empty-notes">
        <p className="eyebrow">404 / Missing note</p>
        <h1>This note is not in the journal.</h1>
        <Link className="text-link" href="/notes">
          Return to all notes <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
