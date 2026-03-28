import Image from 'next/image';
import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface FeatureItem { title: string; description?: string; imageUrl?: string; imageId?: number; }
interface Props { block: BlockData; }

export function FeaturesRenderer({ block }: Props) {
  const c = block.content as {
    title?: string; description?: string;
    items?: FeatureItem[];
    layout?: string; // 'grid-2' | 'grid-3' | 'list'
  } | undefined;

  const items = c?.items ?? [];
  const images = block.images ?? [];
  const layout = c?.layout ?? 'grid-2';
  const thumbnailUrl = getStrapiMedia(block.material?.Thumbnail?.url);

  const gridClass =
    layout === 'grid-3' ? 'grid grid-cols-1 md:grid-cols-3 gap-6' :
    layout === 'list'   ? 'flex flex-col gap-4' :
                          'grid grid-cols-1 md:grid-cols-2 gap-6';

  return (
    <section className="py-12 px-4 md:py-20 md:px-6" style={{ background: '#F5F7FA' }}>
      <div className="max-w-6xl mx-auto">
        {c?.title && (
          <h2 className="text-3xl font-bold mb-3 pl-4"
            style={{ borderLeft: '4px solid var(--color-primary, #E8820C)', color: 'var(--color-heading, #1C1C37)' }}>
            {c.title}
          </h2>
        )}
        {c?.description && (
          <p className="text-sm mb-10 pl-5" style={{ color: '#666' }}>{c.description}</p>
        )}

        <div className={gridClass}>
          {items.map((item, i) => {
            const imgUrl = getStrapiMedia(item.imageUrl) || getStrapiMedia(images[i]?.url) || thumbnailUrl;

            if (layout === 'list') {
              return (
                <div key={i} className="flex gap-5 items-start p-5 rounded-xl bg-white"
                  style={{ border: '1px solid #E0E0E0' }}>
                  {imgUrl && (
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <Image src={imgUrl} alt={item.title} fill className="object-cover" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-base font-bold mb-1" style={{ color: 'var(--color-heading, #1C1C37)' }}>
                      {item.title}
                    </h3>
                    <div className="w-8 h-0.5 mb-2" style={{ background: 'var(--color-primary, #E8820C)' }} />
                    {item.description && (
                      <p className="text-sm leading-relaxed" style={{ color: '#666' }}>{item.description}</p>
                    )}
                  </div>
                </div>
              );
            }

            return (
              <div key={i} className="relative rounded-xl overflow-hidden min-h-[200px] flex flex-col justify-end p-6"
                style={{ background: imgUrl ? undefined : '#2B3F8C' }}>
                {imgUrl && (
                  <>
                    <Image src={imgUrl} alt={item.title} fill className="object-cover" />
                    <div className="absolute inset-0" style={{ background: 'rgba(20,20,60,0.65)' }} />
                  </>
                )}
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <div className="w-8 h-0.5 mb-3" style={{ background: 'var(--color-primary, #E8820C)' }} />
                  {item.description && (
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>{item.description}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
