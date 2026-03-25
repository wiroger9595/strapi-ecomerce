import Image from 'next/image';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface Props {
  block: BlockData;
  merchant?: MerchantData;
}

export function HeroRenderer({ block, merchant }: Props) {
  const c = block.content as { title?: string; description?: string; buttonText?: string } | undefined;
  const bgImage = getStrapiMedia(block.material?.Thumbnail?.url);

  return (
    <section
      className="relative min-h-[70vh] flex items-center justify-center text-white"
      style={{
        background: bgImage
          ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bgImage}) center/cover no-repeat`
          : `linear-gradient(135deg, var(--color-primary), var(--color-secondary))`,
      }}
    >
      <div className="text-center px-6 max-w-3xl mx-auto">
        {merchant?.logo && (
          <div className="mb-6 flex justify-center">
            <Image
              src={getStrapiMedia(merchant.logo.url) || ''}
              alt={merchant.name}
              width={80}
              height={80}
              className="rounded-full bg-white p-1"
            />
          </div>
        )}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {c?.title || merchant?.name || '歡迎'}
        </h1>
        {c?.description && (
          <p className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
            {c.description}
          </p>
        )}
        <a href="#contact" className="btn-primary text-lg">
          {c?.buttonText || '聯絡我們'}
        </a>
      </div>
    </section>
  );
}
