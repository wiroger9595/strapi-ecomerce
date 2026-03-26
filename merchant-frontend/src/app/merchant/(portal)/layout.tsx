import { redirect } from 'next/navigation';
import { getSessionToken, getMe } from '@/lib/auth';
import { getMerchantByOwner } from '@/lib/strapi';
import { logoutAction } from '@/actions/auth';
import { MerchantNav } from '@/components/merchant/MerchantNav';

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const token = await getSessionToken();
  if (!token) redirect('/merchant/login');

  const user = await getMe(token);
  if (!user) redirect('/merchant/login');

  const merchant = await getMerchantByOwner(user.id, token);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F6F6F9' }}>
      {/* Sidebar */}
      <aside
        className="w-64 flex flex-col shrink-0"
        style={{ background: '#1C1C37', borderRight: '1px solid #32324D' }}
      >
        {/* Brand */}
        <div className="px-5 py-5" style={{ borderBottom: '1px solid #32324D' }}>
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0"
              style={{ background: '#4945FF' }}
            >
              {merchant?.name?.[0]?.toUpperCase() ?? 'M'}
            </div>
            <div className="min-w-0">
              <p className="text-white font-semibold text-sm leading-tight truncate">
                {merchant?.name ?? '商家後台'}
              </p>
              <p className="text-xs leading-tight mt-0.5 truncate" style={{ color: '#8E8EA9' }}>
                {user.email}
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: '#4A4A6A' }}>
            總覽
          </p>
          <MerchantNav siteSlug={merchant?.site?.slug} />
        </nav>

        {/* Footer */}
        <div className="px-3 pb-4 pt-3" style={{ borderTop: '1px solid #32324D' }}>
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm"
              style={{ color: '#8E8EA9' }}
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              <span>登出</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-hidden flex flex-col min-w-0">
        {children}
      </main>
    </div>
  );
}
