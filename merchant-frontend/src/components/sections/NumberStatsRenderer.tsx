import type { BlockData } from '@/lib/strapi';

interface StatItem {
  number: string;
  unit?: string;
  label: string;
  description?: string;
}

export function NumberStatsRenderer({ block }: { block: BlockData }) {
  const c = block.content as {
    title?: string;
    subtitle?: string;
    bgStyle?: string;   // 'brand' | 'dark' | 'accent' | 'white' | 'gray'
    ctaText?: string;
    ctaLink?: string;
    items?: StatItem[];
  };

  const title    = c?.title ?? '';
  const subtitle = c?.subtitle ?? '';
  const bgStyle  = c?.bgStyle ?? 'brand';
  const ctaText  = c?.ctaText ?? '';
  const ctaLink  = c?.ctaLink ?? '';
  const items    = c?.items ?? [];

  const bgMap: Record<string, string> = {
    brand:  'var(--color-primary, #4945FF)',
    dark:   'var(--color-heading, #1C1C37)',
    accent: 'var(--color-secondary, #F5A623)',
    white:  '#FFFFFF',
    gray:   '#F4F4F6',
  };

  const isDark   = bgStyle === 'brand' || bgStyle === 'dark' || bgStyle === 'accent';
  const bg       = bgMap[bgStyle] ?? bgMap.brand;
  const titleClr = isDark ? 'white' : 'var(--color-heading, #1C1C37)';
  const subClr   = isDark ? 'rgba(255,255,255,0.7)' : '#666';
  const numClr   = isDark ? 'white' : 'var(--color-heading, #1C1C37)';
  const labelClr = isDark ? 'rgba(255,255,255,0.7)' : '#666';

  return (
    <section className="py-20 sm:py-28" style={{ background: bg }}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        {title && (
          <h2 className="text-2xl sm:text-4xl font-extrabold" style={{ color: titleClr }}>
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mt-2 text-base sm:text-lg" style={{ color: subClr }}>
            {subtitle}
          </p>
        )}

        {/* Stats row */}
        {items.length > 0 && (
          <div className={`mt-10 sm:mt-14 grid gap-8 sm:gap-10 ${items.length === 1 ? 'grid-cols-1' : items.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
            {items.map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-4xl sm:text-6xl md:text-7xl font-black leading-none" style={{ color: numClr }}>
                  {item.number}
                  {item.unit && (
                    <span className="text-2xl sm:text-3xl md:text-4xl font-bold">{item.unit}</span>
                  )}
                </div>
                <div className="mt-3 text-base font-semibold" style={{ color: labelClr }}>
                  {item.label}
                </div>
                {item.description && (
                  <div className="mt-1 text-sm" style={{ color: labelClr, opacity: 0.75 }}>
                    {item.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        {ctaText && (
          <div className="mt-14">
            <a
              href={ctaLink || '#'}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-opacity hover:opacity-85"
              style={{
                background: isDark ? 'rgba(255,255,255,0.15)' : 'var(--color-primary,#4945FF)',
                color: isDark ? 'white' : 'white',
                border: isDark ? '1px solid rgba(255,255,255,0.4)' : 'none',
              }}
            >
              {ctaText}
              <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M4 10h12M10 4l6 6-6 6"/>
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
