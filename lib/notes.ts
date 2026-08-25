import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export type NoteRecord = {
  slug: string;
  title: string;
  author: string;
  dateTime: string;
  formattedDate: string;
  content: string;
};

const notesDirectory = path.join(process.cwd(), 'content', 'notes');

function parseNote(source: string, fileName: string): NoteRecord {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`${fileName} is missing a valid frontmatter block.`);
  }

  const metadata = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => {
        const separator = line.indexOf(':');
        if (separator === -1) {
          throw new Error(`Invalid frontmatter line in ${fileName}: ${line}`);
        }
        return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
      }),
  );

  const { title, author, date } = metadata;
  if (!title || !author || !date) {
    throw new Error(`${fileName} must define title, author, and date.`);
  }

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error(`${fileName} contains an invalid date: ${date}`);
  }

  return {
    slug: fileName.replace(/\.md$/, ''),
    title,
    author,
    dateTime: parsedDate.toISOString(),
    formattedDate: new Intl.DateTimeFormat('en', {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(parsedDate),
    content: match[2].trim(),
  };
}

export async function getAllNotes(): Promise<NoteRecord[]> {
  const fileNames = (await readdir(notesDirectory))
    .filter((fileName) => fileName.endsWith('.md'));

  const notes = await Promise.all(
    fileNames.map(async (fileName) => {
      const source = await readFile(path.join(notesDirectory, fileName), 'utf8');
      return parseNote(source, fileName);
    }),
  );

  return notes.sort((a, b) => b.dateTime.localeCompare(a.dateTime));
}

export async function getNoteBySlug(slug: string): Promise<NoteRecord | undefined> {
  const notes = await getAllNotes();
  return notes.find((note) => note.slug === slug);
}
