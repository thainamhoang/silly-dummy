import type { ReactNode } from 'react';

function renderInline(text: string): ReactNode[] {
  return text
    .split(/(\*\*.*?\*\*|`.*?`|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={index}>{part.slice(1, -1)}</code>;
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={index}>{part.slice(1, -1)}</em>;
      }

      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        return <a href={link[2]} key={index}>{link[1]}</a>;
      }

      return part;
    });
}

export function MarkdownArticle({ markdown }: { markdown: string }) {
  const lines = markdown.trim().split('\n');
  const output: ReactNode[] = [];
  let listItems: string[] = [];
  let quoteLines: string[] = [];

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

  const flushQuote = (key: number) => {
    if (!quoteLines.length) return;
    output.push(
      <blockquote key={`quote-${key}`}>
        {quoteLines.map((quoteLine, quoteIndex) => (
          <span className="blockquote-line" key={`${key}-${quoteIndex}`}>
            {renderInline(quoteLine)}
          </span>
        ))}
      </blockquote>,
    );
    quoteLines = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (line.startsWith('>')) {
      flushList(index);
      quoteLines.push(line.replace(/^>\s?/, ''));
      return;
    }

    flushQuote(index);

    if (line.startsWith('- ')) {
      listItems.push(line.slice(2));
      return;
    }

    flushList(index);
    if (!line) return;
    if (line.startsWith('### ')) {
      output.push(<h4 key={index}>{renderInline(line.slice(4))}</h4>);
    } else if (line.startsWith('## ')) {
      output.push(<h3 key={index}>{renderInline(line.slice(3))}</h3>);
    } else if (line.startsWith('# ')) {
      output.push(<h2 key={index}>{renderInline(line.slice(2))}</h2>);
    } else {
      output.push(<p key={index}>{renderInline(line)}</p>);
    }
  });
  flushList(lines.length);
  flushQuote(lines.length);

  return <div className="markdown-body">{output}</div>;
}
