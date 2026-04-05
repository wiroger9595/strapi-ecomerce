import { getStrapiMedia } from '@/lib/strapi';
import type { BlockData } from '@/lib/strapi';

interface PartnerItem {
  name: string;
  description?: string;
  logoUrl?: string;
  link?: string;
}

export function PartnerBrandRenderer({ block }: { block: BlockData }) {
  const c = block.content as {
    title?: string;
    subtitle?: string;
    items?: PartnerItem[];
  };

  const title = c?.title ?? '';
  const subtitle = c?.subtitle ?? '';
  const items = c?.items ?? [];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--color-heading, #1C1C37)' }}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Partners grid */}
        {items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, i) => {
              const imgSrc = item.logoUrl ? (getStrapiMedia(item.logoUrl) ?? item.logoUrl) : null;
              const Wrapper = item.link ? 'a' : 'div';
              return (
                <Wrapper
                  key={i}
                  href={item.link || undefined}
                  target={item.link ? '_blank' : undefined}
                  rel={item.link ? 'noreferrer' : undefined}
                  className="rounded-xl p-6 transition-all hover:shadow-md"
                  style={{
                    border: '1px solid #EAEAEA',
                    background: 'white',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                    cursor: item.link ? 'pointer' : 'default',
                  }}
                >
                  {/* Logo */}
                  {imgSrc && (
                    <div className="flex items-center justify-center h-20 mb-4 rounded-lg" style={{ background: '#FAFAFA' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgSrc} alt={item.name} className="max-h-16 max-w-full object-contain" />
                    </div>
                  )}

                  {/* Name */}
                  <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-heading, #1C1C37)' }}>
                    {item.name}
                  </h3>

                  {/* Description */}
                  {item.description && (
                    <p className="text-sm leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  )}

                  {/* Link indicator */}
                  {item.link && (
                    <div className="mt-4 pt-4 border-t flex items-center gap-1 text-xs font-medium"
                      style={{ color: 'var(--color-primary, #E8820C)' }}>
                      訪問 →
                    </div>
                  )}
                </Wrapper>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
