import Image from 'next/image';
import Link from 'next/link';
import { heroPhotos } from '@/lib/photos';

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">
            From
            <br />
            <em>everywhere.</em>
          </h1>
          <p className="intro">
            Photographs, field notes, and small pieces of a life being built
            together—one ordinary day at a time.
          </p>
          <div className="hero-actions" aria-label="Explore the journal">
            <Link className="text-link" href="/notes">
              Read the notes <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/photos">
              See the photos <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="hero-collage" aria-label="Three recent memories">
          {heroPhotos.map((photo, index) => (
            <figure
              className={`photo-card photo-card-${['main', 'top', 'bottom'][index]}`}
              key={photo.src}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={index === 0 ? 1200 : 900}
                height={900}
                sizes={photo.sizes}
                priority={index === 0}
                loading={index === 1 ? 'eager' : undefined}
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
          <span className="scribble" aria-hidden="true">
            still here,
            <br />
            still us ↗
          </span>
        </div>
      </section>
    </main>
  );
}
