import type { ReactNode } from 'react';

const heroPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=88',
    alt: 'A couple walking together beside the water',
    caption: 'somewhere by the sea / 06:42',
  },
  {
    src: 'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=900&q=88',
    alt: 'A quiet sunlit travel moment',
    caption: 'the light we kept',
  },
  {
    src: 'https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&w=900&q=88',
    alt: 'A couple smiling together outdoors',
    caption: 'us, mostly laughing',
  },
];

const wallPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1100&q=88',
    alt: 'Friends sharing an afternoon outside',
    note: 'friends who feel like home',
    className: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=88',
    alt: 'A warm house surrounded by greenery',
    note: 'a borrowed little home',
    className: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=900&q=88',
    alt: 'Palm leaves catching soft sunlight',
    note: 'sun on everything',
    className: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1515894347712-4d9164b20b15?auto=format&fit=crop&w=900&q=88',
    alt: 'A coastal moment from a shared trip',
    note: 'one more for the road',
    className: '',
  },
];

const entries = [
  {
    number: '001',
    title: 'The long way to the sea',
    date: 'August 17, 2026',
    author: 'Mina',
    excerpt:
      'A missed turn, two peaches, and the afternoon we decided the scenic route was the only route.',
  },
  {
    number: '002',
    title: 'Notes from a tiny kitchen',
    date: 'July 29, 2026',
    author: 'Theo',
    excerpt:
      'What we cooked when the market closed early and the rain refused to leave.',
  },
  {
    number: '003',
    title: 'Four ordinary Sundays',
    date: 'July 06, 2026',
    author: 'Mina & Theo',
    excerpt:
      'Coffee rings, half-read books, and proof that not every memory needs a plane ticket.',
  },
];

const featuredMarkdown = `
# The long way to the sea

We left before the city was awake, carrying **two coffees**, a paper map, and no particular talent for being on time.

## The turn we missed

The road narrowed after the second village. We should have turned back. Instead, the windows came down and the hills started smelling like warm grass.

> Maybe getting lost is just arriving somewhere without an expectation.

At a roadside stall we bought:

- two peaches, still warm from the sun
- a bag of salted almonds
- one postcard we promised to mail to ourselves

By evening, the sea appeared all at once—silver and enormous. We stayed until our shadows disappeared.

**Filed under:** on the road, small miracles, us
`;

function renderInline(text: string): ReactNode[] {
  return text
    .split(/(\*\*.*?\*\*|`.*?`)/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={index}>{part.slice(1, -1)}</code>;
      }
      return part;
    });
}

function MarkdownArticle({ markdown }: { markdown: string }) {
  const blocks = markdown.trim().split('\n');
  const output: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: number) => {
    if (!listItems.length) return;
    output.push(
      <ul key={`list-${key}`}>
        {listItems.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  blocks.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (line.startsWith('- ')) {
      listItems.push(line.slice(2));
      return;
    }

    flushList(index);
    if (!line) return;
    if (line.startsWith('# ')) {
      output.push(<h2 key={index}>{line.slice(2)}</h2>);
    } else if (line.startsWith('## ')) {
      output.push(<h3 key={index}>{line.slice(3)}</h3>);
    } else if (line.startsWith('> ')) {
      output.push(<blockquote key={index}>{renderInline(line.slice(2))}</blockquote>);
    } else {
      output.push(<p key={index}>{renderInline(line)}</p>);
    }
  });
  flushList(blocks.length);

  return <div className="markdown-body">{output}</div>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Between Us, home">
          <span className="wordmark-mark">M+T</span>
          <span>Between Us</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#journal">Journal</a>
          <a href="#photos">Photo wall</a>
          <a href="#about">About us</a>
        </nav>
        <span className="edition">Vol. 01 — 2026</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">A shared journal by Mina & Theo</p>
          <h1>
            Letters from
            <br />
            <em>everywhere.</em>
          </h1>
          <p className="intro">
            Photographs, field notes, and small pieces of a life being built
            together—one ordinary day at a time.
          </p>
          <a className="text-link" href="#journal">
            Read the latest entry <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero-collage" aria-label="A collage from recent memories">
          <figure className="photo-card photo-card-main">
            <img src={heroPhotos[0].src} alt={heroPhotos[0].alt} />
            <figcaption>{heroPhotos[0].caption}</figcaption>
          </figure>
          <figure className="photo-card photo-card-top">
            <img src={heroPhotos[1].src} alt={heroPhotos[1].alt} />
            <figcaption>{heroPhotos[1].caption}</figcaption>
          </figure>
          <figure className="photo-card photo-card-bottom">
            <img src={heroPhotos[2].src} alt={heroPhotos[2].alt} />
            <figcaption>{heroPhotos[2].caption}</figcaption>
          </figure>
          <span className="scribble" aria-hidden="true">
            still here,
            <br />
            still us ↗
          </span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <span>FIELD NOTES · PHOTOGRAPHS · RECIPES · LONG WALKS · </span>
        <span>FIELD NOTES · PHOTOGRAPHS · RECIPES · LONG WALKS · </span>
      </div>

      <section className="journal-section" id="journal">
        <div className="section-heading">
          <div>
            <p className="eyebrow">From the journal</p>
            <h2>Latest entries</h2>
          </div>
          <p>Three notes, typed slowly.</p>
        </div>

        <div className="entry-list">
          {entries.map((entry) => (
            <a className="entry-row" href="#featured-entry" key={entry.number}>
              <span className="entry-number">{entry.number}</span>
              <span className="entry-main">
                <span className="entry-title">{entry.title}</span>
                <span className="entry-excerpt">{entry.excerpt}</span>
              </span>
              <span className="entry-meta">
                <span>{entry.date}</span>
                <span>Written by {entry.author}</span>
              </span>
              <span className="entry-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="featured-entry" id="featured-entry">
        <aside className="article-aside">
          <p className="eyebrow">Entry 001</p>
          <dl>
            <div><dt>Published</dt><dd>August 17, 2026</dd></div>
            <div><dt>Written by</dt><dd>Mina</dd></div>
            <div><dt>Reading time</dt><dd>3 minutes</dd></div>
          </dl>
          <p className="article-stamp">written in markdown<br />rendered with care</p>
        </aside>
        <article className="article-paper">
          <MarkdownArticle markdown={featuredMarkdown} />
        </article>
      </section>

      <section className="photo-wall" id="photos">
        <div className="photo-wall-intro">
          <p className="eyebrow">The photo wall</p>
          <h2>Proof we<br />were here.</h2>
          <p>
            A changing collage of places, people, and details we nearly forgot.
            Each frame is loaded directly from an image link.
          </p>
        </div>
        <div className="wall-grid">
          {wallPhotos.map((photo, index) => (
            <figure className={`wall-photo ${photo.className}`} key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {photo.note}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">About this place</p>
        <p className="about-lead">
          We&apos;re Mina & Theo. This is our slightly untidy internet scrapbook.
        </p>
        <p className="about-copy">
          Made for our future selves, our far-away friends, and anyone who
          believes the small days deserve remembering too.
        </p>
      </section>

      <footer>
        <a className="wordmark" href="#top">
          <span className="wordmark-mark">M+T</span>
          <span>Between Us</span>
        </a>
        <p>Made together, wherever we are.</p>
        <p>© 2026</p>
      </footer>
    </main>
  );
}
