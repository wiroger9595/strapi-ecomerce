import Image from 'next/image';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { getStrapiMedia, isVideoUrl } from '@/lib/strapi';

interface Props { block: BlockData; merchant?: MerchantData; }

export function HeroRenderer({ block, merchant }: Props) {
  const c = block.content as {
    title?: string; subtitle?: string; description?: string;
    bullets?: string[];
    primaryButtonText?: string; primaryButtonLink?: string;
    secondaryButtonText?: string; secondaryButtonLink?: string;
    layout?: string; // 'split-right' | 'split-left' | 'centered'
    buttonAlign?: string; // 'left' | 'center'
  } | undefined;

  const layout = c?.layout ?? 'split-right';
  const buttonAlign = c?.buttonAlign ?? 'left';
  const imgUrl = getStrapiMedia(block.images?.[0]?.url) || getStrapiMedia(block.material?.Thumbnail?.url);

  const justifyButtons = buttonAlign === 'center' ? 'justify-center' : 'justify-start';

  const TextBlock = () => (
    <div className={layout === 'centered' ? 'text-center mx-auto max-w-2xl' : ''}>
      {c?.subtitle && (
        <p className="text-sm mb-4 tracking-wide uppercase" style={{ color: 'var(--color-muted, #8E8EA9)' }}>
          {c.subtitle}
        </p>
      )}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ color: 'var(--color-heading, #1C1C37)' }}>
        {c?.title || merchant?.name || '歡迎'}
      </h1>
      {c?.description && (
        <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--color-text, #444)' }}>
          {c.description}
        </p>
      )}
      {(c?.bullets ?? []).length > 0 && (
        <ul className="space-y-2 mb-8">
          {(c?.bullets ?? []).map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-text, #444)' }}>
              <span className="mt-0.5 font-bold" style={{ color: 'var(--color-primary, #E8820C)' }}>✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      <div className={`flex flex-wrap gap-3 ${justifyButtons}`}>
        {c?.primaryButtonText && (
          <a href={c.primaryButtonLink || '#contact'}
            className="inline-block px-7 py-3 text-sm font-semibold text-white rounded transition-opacity hover:opacity-90"
            style={{ background: 'var(--color-primary, #E8820C)' }}>
            {c.primaryButtonText}
          </a>
        )}
        {c?.secondaryButtonText && (
          <a href={c.secondaryButtonLink || '#'}
            className="inline-block px-7 py-3 text-sm font-semibold rounded border transition-colors hover:opacity-80"
            style={{ color: 'var(--color-primary, #E8820C)', borderColor: 'var(--color-primary, #E8820C)', background: 'white' }}>
            {c.secondaryButtonText}
          </a>
        )}
      </div>
    </div>
  );

  const isVideo = imgUrl ? isVideoUrl(imgUrl) : false;

  const ImageBlock = ({ className = '' }: { className?: string }) => (
    <div className={`flex justify-center ${className}`}>
      {imgUrl ? (
        <div className="relative w-full max-w-md aspect-square rounded-xl overflow-hidden">
          {isVideo ? (
            <video src={imgUrl} className="w-full h-full object-contain" autoPlay muted loop playsInline />
          ) : (
            <Image src={imgUrl} alt={c?.title || ''} fill className="object-contain" />
          )}
        </div>
      ) : (
        <div className="w-full max-w-md aspect-square rounded-xl flex items-center justify-center"
          style={{ background: '#F5F7FA', border: '2px dashed #DCDCE4' }}>
          <p className="text-sm" style={{ color: '#8E8EA9' }}>上傳圖片或影片</p>
        </div>
      )}
    </div>
  );

  if (layout === 'centered') {
    return (
      <section className="min-h-[60vh] md:min-h-[80vh] flex flex-col items-center justify-center px-5 py-12 sm:px-8 md:py-20 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto w-full flex flex-col items-center gap-10">
          <TextBlock />
          <ImageBlock className="w-full max-w-lg" />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[60vh] md:min-h-[80vh] flex items-center px-5 py-12 sm:px-8 md:py-20 lg:px-12 bg-white">
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {layout === 'split-left' ? (
          <>
            <div className="order-2 md:order-1"><ImageBlock /></div>
            <div className="order-1 md:order-2"><TextBlock /></div>
          </>
        ) : (
          <>
            <TextBlock />
            <ImageBlock />
          </>
        )}
      </div>
    </section>
  );
}
