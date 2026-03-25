import Link from 'next/link';
import { fetchAPI, type MerchantSiteData } from '@/lib/strapi';

export const revalidate = 60;

export default async function Home() {
  let sites: MerchantSiteData[] = [];
  try {
    const data = await fetchAPI<{ data: MerchantSiteData[] }>('/merchant-sites', {
      filters: { publishedAt: { $notNull: true } },
      populate: { merchant: { populate: ['logo'] } },
    });
    sites = data.data || [];
  } catch {
    // Strapi not running
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-sm flex-shrink-0">
              🏪
            </div>
            <span className="font-semibold text-sm">SiteBuilder</span>
          </div>
          <Link
            href="/merchant/login"
            className="text-sm text-slate-300 hover:text-white border border-slate-600 hover:border-slate-400 px-4 py-2 rounded-lg transition-colors"
          >
            商家登入
          </Link>
        </div>

        {/* Hero */}
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-1.5 text-blue-300 text-xs font-medium mb-8">
            <span>✨</span> 商家形象網站平台
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
            打造專屬
            <span className="text-blue-400"> 形象網站</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            從精選設計模板中選擇，快速建立屬於您品牌的形象網站
            <br className="hidden md:block" />
            無需任何技術背景，幾個步驟即可完成
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/merchant/login"
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-lg shadow-blue-500/25"
            >
              商家登入管理
            </Link>
            {sites.length > 0 && (
              <a
                href="#sites"
                className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
              >
                瀏覽商家網站
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Features strip */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-3 gap-8 text-center">
          {[
            { icon: '🎨', title: '精選模板', desc: '多種設計風格任選' },
            { icon: '⚡', title: '快速建站', desc: '幾步驟即可完成設定' },
            { icon: '📱', title: '自適應設計', desc: '手機電腦完美呈現' },
          ].map(f => (
            <div key={f.title}>
              <div className="text-3xl mb-2">{f.icon}</div>
              <p className="font-semibold text-gray-800 text-sm">{f.title}</p>
              <p className="text-gray-400 text-xs mt-0.5">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sites grid */}
      {sites.length > 0 && (
        <section id="sites" className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">商家網站展示</h2>
            <p className="text-gray-400 text-sm mt-2">以下是已建立的商家形象網站</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sites.map(site => (
              <Link
                key={site.documentId}
                href={`/site/${site.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all p-5"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-4 text-lg">
                  🏪
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                  {site.title}
                </h3>
                {site.merchant && (
                  <p className="text-gray-400 text-sm">{site.merchant.name}</p>
                )}
                <span className="inline-block mt-4 text-blue-500 text-xs font-medium">
                  前往網站 →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {sites.length === 0 && (
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <p className="text-gray-200 text-5xl mb-4">🏗️</p>
          <p className="text-gray-500 text-sm">尚無已發布的商家網站</p>
        </div>
      )}

      <footer className="border-t border-gray-200 py-8 text-center text-gray-400 text-xs">
        <p>© {new Date().getFullYear()} SiteBuilder Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
