import type { Metadata } from 'next';
import Image from 'next/image';
import { wallPhotos } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'Photos',
  description: 'A single collage of places, people, and details worth keeping.',
};

export default function PhotosPage() {
  return (
    <main className="photos-page">
      <header className="page-masthead">
        <div>
          <h1>
            Proof we
            <br />
            were here.
          </h1>
        </div>
        <p>
          No albums, no filter needed.
        </p>
      </header>

      <section className="wall-grid" aria-label="Photo collage">
        {wallPhotos.map((photo, index) => (
          <figure className={`wall-photo ${photo.className}`} key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1400}
              height={900}
              loading={index === 0 ? 'eager' : undefined}
              sizes={photo.className === 'wide'
                ? '(max-width: 640px) 100vw, 86vw'
                : '(max-width: 640px) 100vw, (max-width: 980px) 43vw, 40vw'}
            />
            <figcaption>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {photo.note}
            </figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
