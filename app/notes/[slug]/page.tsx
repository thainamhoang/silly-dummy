import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MarkdownArticle } from '@/components/markdown-article';
import { getAllNotes, getNoteBySlug } from '@/lib/notes';

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const notes = await getAllNotes();
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return { title: 'Note not found' };
  }

  return {
    title: note.title,
    description: `A note by ${note.author}, written ${note.formattedDate}.`,
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <main className="note-detail-page">
      <nav className="note-detail-toolbar" aria-label="Notes navigation">
        <Link className="note-back-link" href="/notes">← All notes</Link>
      </nav>

      <article className="note-paper">
        <header className="note-header">
          <p className="eyebrow">From the journal</p>
          <h1>{note.title}</h1>
          <dl>
            <div>
              <dt>Author</dt>
              <dd>{note.author}</dd>
            </div>
            <div>
              <dt>Date & time</dt>
              <dd>
                <time dateTime={note.dateTime}>{note.formattedDate}</time>
              </dd>
            </div>
          </dl>
        </header>
        <MarkdownArticle markdown={note.content} />
      </article>
    </main>
  );
}
