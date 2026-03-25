import Image from 'next/image';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface SocialLink {
  platform: string;
  url: string;
}

const platformIcons: Record<string, string> = {
  Facebook: '📘', Instagram: '📷', Twitter: '🐦',
  LinkedIn: '💼', YouTube: '🎬', Line: '💬', TikTok: '🎵',
};

interface Props {
  block: BlockData;
  merchant?: MerchantData;
}

export function FooterRenderer({ block, merchant }: Props) {
  const c = block.content as { copyright?: string; socialLinks?: SocialLink[] } | undefined;
  const links = c?.socialLinks || [];

  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            {merchant?.logo && (
              <Image
                src={getStrapiMedia(merchant.logo.url) || ''}
                alt={merchant.name}
                width={40}
                height={40}
                className="rounded-full"
              />
            )}
            <span className="text-xl font-semibold">{merchant?.name || ''}</span>
          </div>

          {links.length > 0 && (
            <div className="flex items-center gap-4">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:opacity-80 transition-opacity"
                  title={link.platform}
                >
                  {platformIcons[link.platform] || '🔗'}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
          {c?.copyright || `© ${new Date().getFullYear()} ${merchant?.name || ''}. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
}
