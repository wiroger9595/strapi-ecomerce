import Image from 'next/image';
import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface Props {
  block: BlockData;
}

export function GalleryRenderer({ block }: Props) {
  const c = block.content as { title?: string; description?: string } | undefined;
  const images = block.images || [];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {c?.title && <h2 className="section-title">{c.title}</h2>}
        {c?.description && <p className="section-description">{c.description}</p>}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, index) => {
            const url = getStrapiMedia(img.url);
            if (!url) return null;
            return (
              <div
                key={index}
                className="relative aspect-square overflow-hidden"
                style={{ borderRadius: 'var(--border-radius)' }}
              >
                <Image
                  src={url}
                  alt={img.alternativeText || `Gallery ${index + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
