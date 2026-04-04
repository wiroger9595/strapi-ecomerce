import Image from 'next/image';
import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia, isVideoUrl } from '@/lib/strapi';

interface Item {
  title: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  imageUrl?: string;
}

interface Props { block: BlockData; }

export function ImageTextRenderer({ block }: Props) {
  const c = block.content as {
    title?: string;
    badge?: string;
    items?: Item[];
  } | undefined;

  const items = c?.items ?? [];
  const images = block.images ?? [];

  return (
    <section className="py-12 px-5 sm:px-8 md:py-20 lg:px-12" style={{ background: '#F5F7FA' }}>
      <div className="max-w-5xl mx-auto">

        {/* Section heading */}
        {(c?.title || c?.badge) && (
          <div className="flex items-center justify-center gap-3 mb-10 md:mb-14">
            {c?.title && (
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold" style={{ color: 'var(--color-heading, #1C1C37)' }}>
                {c.title}
              </h2>
            )}
            {c?.badge && (
              <span className="text-sm sm:text-base font-bold px-3 py-1 rounded"
                style={{ background: 'var(--color-primary, #E8820C)', color: 'white', whiteSpace: 'nowrap' }}>
                {c.badge}
              </span>
            )}
          </div>
        )}

        {/* Alternating rows */}
        <div className="flex flex-col gap-6 md:gap-8">
          {items.map((item, i) => {
            const mediaUrl = getStrapiMedia(item.imageUrl) || getStrapiMedia(images[i]?.url) || null;
            const video = isVideoUrl(mediaUrl);
            const imgOnLeft = i % 2 === 0;

            return (
              <div key={i}
                className="flex flex-col md:flex-row overflow-hidden rounded-xl"
                style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}
              >
                {/* Image side */}
                <div className={`w-full md:w-1/2 shrink-0 ${imgOnLeft ? 'md:order-1' : 'md:order-2'} relative`}
                  style={{ minHeight: '220px' }}>
                  {mediaUrl ? (
                    video ? (
                      <video src={mediaUrl} className="absolute inset-0 w-full h-full object-cover"
                        autoPlay muted loop playsInline />
                    ) : (
                      <Image src={mediaUrl} alt={item.title} fill className="object-cover" />
                    )
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center"
                      style={{ background: '#E8E8EE' }}>
                      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" stroke="#C0C0CF" strokeWidth={1.2}>
                        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21 15 16 10 5 21"/>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Text side */}
                <div className={`flex-1 flex flex-col justify-between p-7 md:p-10 ${imgOnLeft ? 'md:order-2' : 'md:order-1'}`}>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-4 leading-snug"
                      style={{ color: 'var(--color-heading, #1C1C37)' }}>
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#555' }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                  {item.buttonText && (
                    <div className="mt-6 flex justify-end">
                      <a href={item.buttonLink || '#'}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-full transition-opacity hover:opacity-80"
                        style={{ border: '1.5px solid var(--color-heading, #1C1C37)', color: 'var(--color-heading, #1C1C37)', background: 'white' }}>
                        {item.buttonText}
                        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M3 8h10M9 4l4 4-4 4"/>
                        </svg>
                      </a>
                    </div>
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
