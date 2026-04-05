import Image from 'next/image';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { getStrapiMedia, isVideoUrl } from '@/lib/strapi';

interface Props { block: BlockData; merchant?: MerchantData; }

const CARD_BG: Record<string, string> = {
  mint:   'linear-gradient(135deg, #E0FAF0 0%, #C8F5E4 100%)',
  blue:   'linear-gradient(135deg, #E0F0FF 0%, #C8E4FF 100%)',
  purple: 'linear-gradient(135deg, #EFE8FF 0%, #DDD0FF 100%)',
  peach:  'linear-gradient(135deg, #FFF0E0 0%, #FFE0C0 100%)',
  gray:   'linear-gradient(135deg, #F3F4F6 0%, #E9EAEC 100%)',
};

/** Renders text with **bold** markdown syntax */
function RichText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p className={className} style={style}>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={i}>{part.slice(2, -2)}</strong>
          : part
      )}
    </p>
  );
}

export function HeroVideoRenderer({ block, merchant }: Props) {
  const c = block.content as {
    badge?: string;
    title?: string;
    description?: string;
    primaryButtonText?: string; primaryButtonLink?: string;
    secondaryButtonText?: string; secondaryButtonLink?: string;
    cardCaption?: string;
    cardSubCaption?: string;
    cardBg?: string;
  } | undefined;

  const imgUrl = getStrapiMedia(block.images?.[0]?.url) || getStrapiMedia(block.material?.Thumbnail?.url);
  const isVideo = imgUrl ? isVideoUrl(imgUrl) : false;
  const cardBg = CARD_BG[c?.cardBg ?? 'mint'] ?? CARD_BG.mint;

  return (
    <section className="min-h-[60vh] md:min-h-[80vh] flex items-center px-5 py-12 sm:px-8 md:py-20 lg:px-12 bg-white">
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left: text */}
        <div>
          {c?.badge && (
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
              style={{ background: '#F5F5FF', color: '#4945FF', border: '1px solid #E0DFFF' }}>
              {c.badge}
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6 whitespace-pre-line"
            style={{ color: 'var(--color-heading, #1C1C37)' }}>
            {c?.title || merchant?.name || '歡迎'}
          </h1>
          {c?.description && (
            <RichText
              text={c.description}
              className="text-base leading-relaxed mb-8"
              style={{ color: 'var(--color-text, #555)' }}
            />
          )}
          <div className="flex flex-wrap gap-3">
            {c?.primaryButtonText && (
              <a href={c.primaryButtonLink || '#contact'}
                className="inline-block px-6 py-3 text-sm font-semibold text-white rounded-lg transition-opacity hover:opacity-90"
                style={{ background: 'var(--color-primary, #E8820C)' }}>
                {c.primaryButtonText}
              </a>
            )}
            {c?.secondaryButtonText && (
              <a href={c.secondaryButtonLink || '#'}
                className="inline-block px-6 py-3 text-sm font-semibold rounded-lg border transition-colors hover:opacity-80"
                style={{ color: 'var(--color-primary, #E8820C)', borderColor: 'var(--color-primary, #E8820C)', background: 'white' }}>
                {c.secondaryButtonText}
              </a>
            )}
          </div>
        </div>

        {/* Right: video/image card */}
        <div className="flex justify-center">
          <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-sm"
            style={{ background: cardBg, padding: '20px' }}>
            {imgUrl ? (
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-white/40">
                {isVideo ? (
                  <video src={imgUrl} className="w-full h-full object-cover" autoPlay muted loop playsInline />
                ) : (
                  <Image src={imgUrl} alt={c?.title || ''} fill className="object-cover" />
                )}
              </div>
            ) : (
              <div className="w-full aspect-video rounded-2xl flex items-center justify-center bg-white/40"
                style={{ border: '2px dashed rgba(0,0,0,0.1)' }}>
                <p className="text-sm" style={{ color: '#8E8EA9' }}>上傳影片或圖片</p>
              </div>
            )}
            {(c?.cardCaption || c?.cardSubCaption) && (
              <div className="pt-4 pb-1 px-1 text-center">
                {c.cardCaption && (
                  <p className="text-base font-bold mb-1" style={{ color: '#1C1C37' }}>{c.cardCaption}</p>
                )}
                {c.cardSubCaption && (
                  <p className="text-xs" style={{ color: '#6B7280' }}>{c.cardSubCaption}</p>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
