import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface Props {
  block: BlockData;
}

export function CTARenderer({ block }: Props) {
  const c = block.content as {
    title?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  } | undefined;
  const bgImage = getStrapiMedia(block.images?.[0]?.url);

  return (
    <section
      className="py-24 px-6 text-white text-center"
      style={{
        background: bgImage
          ? `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bgImage}) center/cover no-repeat`
          : `linear-gradient(135deg, var(--color-primary), var(--color-secondary))`,
      }}
    >
      <div className="max-w-3xl mx-auto">
        {c?.title && <h2 className="text-3xl md:text-4xl font-bold mb-4">{c.title}</h2>}
        {c?.description && <p className="text-lg opacity-90 mb-8">{c.description}</p>}
        {c?.buttonText && (
          <a
            href={c.buttonLink || '#'}
            className="inline-block bg-white font-semibold px-8 py-4 text-lg transition-opacity hover:opacity-90"
            style={{ color: 'var(--color-primary)', borderRadius: 'var(--border-radius)' }}
          >
            {c.buttonText}
          </a>
        )}
      </div>
    </section>
  );
}
