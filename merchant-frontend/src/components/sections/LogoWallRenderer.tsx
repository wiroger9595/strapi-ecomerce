import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface LogoItem {
  name: string;
  color?: string;
  imageUrl?: string;
}

export function LogoWallRenderer({ block }: { block: BlockData }) {
  const c = block.content as {
    title?: string;
    subtitle?: string;
    columns?: string;   // '3' | '4' | '5'
    bgColor?: string;   // 'white' | 'gray'
    items?: LogoItem[];
  };

  const title    = c?.title ?? '';
  const subtitle = c?.subtitle ?? '';
  const columns  = c?.columns ?? '5';
  const bgColor  = c?.bgColor ?? 'gray';
  const items    = c?.items ?? [];

  // flex basis per column count — items always center-wrap
  const itemClass: Record<string, string> = {
    '3': 'basis-[calc(50%-8px)] sm:basis-[calc(33.333%-11px)]',
    '4': 'basis-[calc(50%-8px)] sm:basis-[calc(25%-12px)]',
    '5': 'basis-[calc(50%-8px)] sm:basis-[calc(33.333%-11px)] md:basis-[calc(20%-13px)]',
  };

  return (
    <section
      className="py-16 sm:py-20"
      style={{ background: bgColor === 'white' ? 'white' : '#F4F4F6' }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2
                className="text-2xl sm:text-3xl font-extrabold"
                style={{ color: 'var(--color-heading, #1C1C37)' }}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base sm:text-lg max-w-2xl mx-auto" style={{ color: '#666' }}>
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Logo grid */}
        {items.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4">
            {items.map((item, i) => {
              const imgSrc = item.imageUrl ? (getStrapiMedia(item.imageUrl) ?? item.imageUrl) : null;
              const cls = itemClass[columns] ?? itemClass['5'];
              return (
                <div
                  key={i}
                  className={`${cls} flex items-center justify-center h-16 sm:h-20 rounded-xl bg-white px-4 shrink-0`}
                  style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.07)', border: '1px solid #EAEAEA' }}
                >
                  {imgSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={imgSrc}
                      alt={item.name}
                      className="max-h-10 max-w-full object-contain"
                    />
                  ) : (
                    <span
                      className="text-lg sm:text-xl font-extrabold tracking-tight text-center leading-tight"
                      style={{ color: item.color || 'var(--color-heading, #1C1C37)' }}
                    >
                      {item.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
