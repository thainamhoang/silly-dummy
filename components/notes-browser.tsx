'use client';

import { useState } from 'react';
import { MarkdownArticle } from '@/components/markdown-article';
import type { NoteRecord } from '@/lib/notes';

export function NotesBrowser({ notes }: { notes: NoteRecord[] }) {
  const [selectedSlug, setSelectedSlug] = useState(notes[0]?.slug ?? '');
  const selectedNote = notes.find((note) => note.slug === selectedSlug) ?? notes[0];

  if (!selectedNote) {
    return <p className="empty-notes">No Markdown notes found yet.</p>;
  }

  return (
    <div className="notes-workspace">
      <aside className="notes-index" aria-label="Select a note">
        <p className="eyebrow">Filed notes</p>
        <div className="note-selector" role="list">
          {notes.map((note, index) => {
            const isActive = note.slug === selectedNote.slug;
            return (
              <button
                className={`note-select${isActive ? ' is-active' : ''}`}
                type="button"
                onClick={() => setSelectedSlug(note.slug)}
                aria-pressed={isActive}
                key={note.slug}
              >
                <span>{String(index + 1).padStart(3, '0')}</span>
                <strong>{note.title}</strong>
                <time dateTime={note.dateTime}>{note.formattedDate}</time>
              </button>
            );
          })}
        </div>
        <p className="markdown-hint">
          Add more entries to <code>content/notes</code>.
        </p>
      </aside>

      <article className="note-paper" aria-live="polite">
        <header className="note-header">
          <p className="eyebrow">Selected note</p>
          <h1>{selectedNote.title}</h1>
          <dl>
            <div>
              <dt>Author</dt>
              <dd>{selectedNote.author}</dd>
            </div>
            <div>
              <dt>Date & time</dt>
              <dd>
                <time dateTime={selectedNote.dateTime}>{selectedNote.formattedDate}</time>
              </dd>
            </div>
          </dl>
        </header>
        <MarkdownArticle markdown={selectedNote.content} />
      </article>
    </div>
  );
}
