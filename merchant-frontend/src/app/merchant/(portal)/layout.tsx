import { redirect } from 'next/navigation';
import { getSessionToken, getMe } from '@/lib/auth';
import { getMerchantByOwner } from '@/lib/strapi';
import { logoutAction } from '@/actions/auth';
import Link from 'next/link';

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const token = await getSessionToken();
  if (!token) redirect('/merchant/login');

  const user = await getMe(token);
  if (!user) redirect('/merchant/login');

  const merchant = await getMerchantByOwner(user.id, token);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F6F6F9' }}>
      {/* Strapi-style sidebar */}
      <aside
        className="w-60 flex flex-col shrink-0"
        style={{ background: '#1C1C37', borderRight: '1px solid #32324D' }}
      >
        {/* Brand */}
        <div className="px-5 py-5" style={{ borderBottom: '1px solid #32324D' }}>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0"
              style={{ background: '#4945FF' }}
            >
              S
            </div>
            <div>
              <p className="text-white font-semibold text-sm leading-tight">商家後台</p>
              <p className="text-xs leading-tight mt-0.5" style={{ color: '#8E8EA9' }}>
                {merchant?.name || user.username}
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: '#666687' }}>
            管理
          </p>
          <NavItem href="/merchant/dashboard" label="儀表板" icon={
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          }/>
          <NavItem href="/merchant/editor" label="網站編輯" icon={
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          }/>
          {merchant?.site?.slug && (
            <a
              href={`/site/${merchant.site.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors"
              style={{ color: '#8E8EA9' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#fff'; (e.currentTarget as HTMLElement).style.background = '#32324D'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#8E8EA9'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              <span>查看網站</span>
            </a>
          )}
        </nav>

        {/* User footer */}
        <div className="px-3 pb-4" style={{ borderTop: '1px solid #32324D' }}>
          <div className="px-3 py-3">
            <p className="text-sm font-medium truncate" style={{ color: '#C0C0CF' }}>
              {user.email}
            </p>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors"
              style={{ color: '#8E8EA9' }}
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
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

function NavItem({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors"
      style={{ color: '#C0C0CF' }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
