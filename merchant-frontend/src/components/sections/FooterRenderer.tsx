import Image from 'next/image';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface SocialLink { platform: string; url: string; }
interface Props { block: BlockData; merchant?: MerchantData; }

const platformIcons: Record<string, string> = {
  Facebook: 'f', Instagram: 'ig', Twitter: 'tw', LinkedIn: 'in',
  YouTube: 'yt', Line: 'L', TikTok: 'tk',
};

export function FooterRenderer({ block, merchant }: Props) {
  const c = block.content as { copyright?: string; socialLinks?: SocialLink[] } | undefined;
  const links = c?.socialLinks ?? [];
  const logoUrl = merchant?.logo ? getStrapiMedia(merchant.logo.url) : null;

  return (
    <footer className="py-10 px-4 md:py-12 md:px-6" style={{ background: 'var(--color-heading, #1C1C37)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 mb-8"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-3">
            {logoUrl && <Image src={logoUrl} alt={merchant?.name || ''} width={36} height={36} className="rounded-lg object-contain" />}
            <span className="text-lg font-semibold text-white">{merchant?.name || ''}</span>
          </div>
          {links.length > 0 && (
            <div className="flex items-center gap-3">
              {links.map((link, i) => (
                <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold text-white transition-opacity hover:opacity-80"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
                  title={link.platform}>
                  {platformIcons[link.platform] ?? link.platform[0]}
                </a>
              ))}
            </div>
          )}
        </div>
        <p className="text-center text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
          {c?.copyright || `© ${new Date().getFullYear()} ${merchant?.name || ''}. All rights reserved.`}
        </p>
      </div>
    </footer>
  );
}
