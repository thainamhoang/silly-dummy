import type { Metadata } from 'next';
import { NotesBrowser } from '@/components/notes-browser';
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
      <NotesBrowser notes={notes} />
    </main>
  );
}
