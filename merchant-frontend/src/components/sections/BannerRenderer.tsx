import type { ReactNode } from 'react';
import type { BlockData } from '@/lib/strapi';
import { getStrapiMedia, isVideoUrl } from '@/lib/strapi';

interface Props { block: BlockData; }

export function BannerRenderer({ block }: Props) {
  const c = block.content as {
    layout?: string;       // 'overlay' | 'side-right' | 'side-left' | 'image-only'
    title?: string;
    subtitle?: string;
    buttonText?: string;
    buttonLink?: string;
    link?: string;
    imageUrl?: string;
  } | undefined;

  const images = block.images ?? [];
  const layout = c?.layout ?? 'overlay';
  const imgUrl =
    getStrapiMedia(c?.imageUrl) ||
    getStrapiMedia(images[0]?.url) ||
    null;

  const Wrapper = ({ children, className, style }: {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
  }) =>
    c?.link ? (
      <a href={c.link} className={className} style={style} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <div className={className} style={style}>{children}</div>
    );

  const isVideo = isVideoUrl(imgUrl);

  if (layout === 'image-only') {
    return (
      <section className="w-full">
        <Wrapper className="block w-full">
          {imgUrl ? (
            isVideo ? (
              <video src={imgUrl} className="w-full object-cover" style={{ maxHeight: '320px' }} autoPlay muted loop playsInline />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imgUrl} alt={c?.title ?? ''} className="w-full object-cover" style={{ maxHeight: '320px' }} />
            )
          ) : (
            <div className="w-full h-40 flex items-center justify-center" style={{ background: '#E8E8EE' }}>
              <span className="text-sm" style={{ color: '#8E8EA9' }}>廣告圖片 / 影片</span>
            </div>
          )}
        </Wrapper>
      </section>
    );
  }

  if (layout === 'side-right' || layout === 'side-left') {
    const imgOnRight = layout === 'side-right';
    return (
      <section className="py-10 px-5 sm:px-8 lg:px-12" style={{ background: '#F5F7FA' }}>
        <div className={`max-w-5xl mx-auto flex flex-col ${imgOnRight ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}>
          <div className="flex-1 space-y-4">
            {c?.title && (
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: 'var(--color-heading, #1C1C37)' }}>
                {c.title}
              </h2>
            )}
            {c?.subtitle && (
              <p className="text-base" style={{ color: '#555' }}>{c.subtitle}</p>
            )}
            {c?.buttonText && (
              <a
                href={c.buttonLink || '#'}
                className="inline-block px-8 py-3 text-sm font-semibold text-white rounded transition-opacity hover:opacity-90"
                style={{ background: 'var(--color-primary, #E8820C)' }}
              >
                {c.buttonText}
              </a>
            )}
          </div>
          <div className="w-full md:w-1/2 shrink-0 overflow-hidden rounded-lg">
            {imgUrl ? (
              isVideo ? (
                <video src={imgUrl} className="w-full h-48 sm:h-64 object-cover" autoPlay muted loop playsInline />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={imgUrl} alt={c?.title ?? ''} className="w-full h-48 sm:h-64 object-cover" />
              )
            ) : (
              <div className="w-full h-48 sm:h-64 flex items-center justify-center rounded-lg" style={{ background: '#DCDCE4' }}>
                <span className="text-sm" style={{ color: '#8E8EA9' }}>廣告圖片 / 影片</span>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // default: overlay
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '240px' }}>
      {imgUrl ? (
        isVideo ? (
          <video src={imgUrl} className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imgUrl} alt={c?.title ?? ''} className="absolute inset-0 w-full h-full object-cover" />
        )
      ) : (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #1C1C37 0%, #32324D 100%)' }} />
      )}
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.45)' }} />
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-16 md:py-24">
        {c?.title && (
          <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-white mb-3 drop-shadow">
            {c.title}
          </h2>
        )}
        {c?.subtitle && (
          <p className="text-base text-white/80 mb-6 max-w-xl drop-shadow">{c.subtitle}</p>
        )}
        {c?.buttonText && (
          <a
            href={c.buttonLink || '#'}
            className="inline-block px-10 py-3 text-sm font-semibold text-white rounded transition-opacity hover:opacity-90"
            style={{ background: 'var(--color-primary, #E8820C)' }}
          >
            {c.buttonText}
          </a>
        )}
      </div>
    </section>
  );
}
