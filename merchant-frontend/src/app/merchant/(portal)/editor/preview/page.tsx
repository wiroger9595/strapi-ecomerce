import { redirect } from 'next/navigation';
import { getSessionToken, getMe } from '@/lib/auth';
import { getMerchantByOwner } from '@/lib/strapi';
import { generateThemeCSS } from '@/lib/theme';
import { SectionRenderer } from '@/components/sections/SectionRenderer';
import type { BlockData } from '@/lib/strapi';
import Link from 'next/link';

export default async function PreviewPage() {
  const token = await getSessionToken();
  if (!token) redirect('/merchant/login');

  const user = await getMe(token);
  if (!user) redirect('/merchant/login');

  const merchant = await getMerchantByOwner(user.id, token);

  if (!merchant?.site) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-400">尚未建立網站</p>
      </div>
    );
  }

  const site = merchant.site;
  const themeCSS = generateThemeCSS(site.theme);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
      {/* Floating bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-sm px-6 py-3 flex items-center justify-between">
        <Link
          href="/merchant/editor"
          className="text-white text-sm hover:text-blue-300 transition flex items-center gap-2"
        >
          ← 返回編輯
        </Link>
        <span className="text-slate-400 text-sm font-medium">預覽模式</span>
        {site.slug && (
          <a
            href={`/site/${site.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 text-sm hover:text-blue-300 transition"
          >
            公開網址 ↗
          </a>
        )}
      </div>
      <div className="pt-12">
        <main className="min-h-screen">
          {site.sections?.map((block: BlockData, index: number) => (
            <SectionRenderer
              key={`${block.material?.Category}-${index}`}
              block={block}
              merchant={merchant}
            />
          ))}
        </main>
      </div>
    </>
  );
}
