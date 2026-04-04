import Image from 'next/image';
import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia, isVideoUrl } from '@/lib/strapi';

interface Stat { label: string; value: string; }
interface Props { block: BlockData; }

export function GalleryRenderer({ block }: Props) {
  const c = block.content as { title?: string; description?: string; stats?: Stat[] } | undefined;
  const images = block.images ?? [];
  const stats = c?.stats ?? [];

  return (
    <section className="py-12 px-5 sm:px-8 md:py-20 lg:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        {c?.title && (
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-right"
            style={{ color: 'var(--color-primary, #E8820C)' }}>
            {c.title}
          </h2>
        )}
        {c?.description && (
          <p className="text-sm mb-10 text-right" style={{ color: '#666' }}>{c.description}</p>
        )}

        {images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
            {images.map((img, i) => {
              const url = getStrapiMedia(img.url);
              if (!url) return null;
              const video = isVideoUrl(img.url);
              return (
                <div key={i} className="relative aspect-square rounded-lg overflow-hidden group">
                  {video ? (
                    <video src={url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      autoPlay muted loop playsInline />
                  ) : (
                    <Image src={url} alt={img.alternativeText || `圖片 ${i + 1}`} fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {stats.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t" style={{ borderColor: '#DCDCE4' }}>
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-bold mb-2" style={{ color: 'var(--color-heading, #1C1C37)' }}>{s.value}</p>
                <div className="w-8 h-0.5 mx-auto mb-2" style={{ background: 'var(--color-primary, #E8820C)' }} />
                <p className="text-sm" style={{ color: '#666' }}>{s.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
