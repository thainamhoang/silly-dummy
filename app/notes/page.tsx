import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllNotes } from '@/lib/notes';

export const metadata: Metadata = {
  title: 'Notes',
  description: 'Field notes written in Markdown and kept for later.',
};

export default async function NotesPage() {
  const notes = await getAllNotes();

  return (
    <main className="notes-page">
      <header className="notes-masthead">
        <p className="eyebrow">From the journal</p>
        <h1>Notes, typed slowly.</h1>
      </header>

      {notes.length ? (
        <section className="notes-directory" aria-label="All notes">
          <ol className="notes-list">
            {notes.map((note, index) => (
              <li key={note.slug}>
                <Link className="note-list-link" href={`/notes/${note.slug}`}>
                  <span className="note-list-number">
                    {String(index + 1).padStart(3, '0')}
                  </span>
                  <span className="note-list-copy">
                    <strong>{note.title}</strong>
                    <span>By {note.author}</span>
                  </span>
                  <time dateTime={note.dateTime}>{note.formattedDate}</time>
                  <span className="note-list-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <p className="empty-notes">No Markdown notes found yet.</p>
      )}
    </main>
  );
}
