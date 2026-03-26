'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  href: string;
  label: string;
  desc: string;
  icon: React.ReactNode;
  exact?: boolean;
}

const navItems: NavItem[] = [
  {
    href: '/merchant/dashboard',
    label: '儀表板',
    desc: '網站狀態總覽',
    exact: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    href: '/merchant/editor',
    label: '網站編輯',
    desc: '新增 · 排版 · 內容 · 主題',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
  },
  {
    href: '/merchant/editor/preview',
    label: '預覽網站',
    desc: '查看目前設計效果',
    exact: true,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
  },
];

export function MerchantNav({ siteSlug }: { siteSlug?: string }) {
  const pathname = usePathname();

  return (
    <div className="space-y-0.5">
      {navItems.map((item) => {
        const isActive = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href) && !(item.href === '/merchant/editor' && pathname === '/merchant/editor/preview');

        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-start gap-3 px-3 py-2.5 rounded-md transition-colors"
            style={{
              background: isActive ? '#32324D' : 'transparent',
              color: isActive ? '#fff' : '#C0C0CF',
            }}
          >
            <span className="mt-0.5">{item.icon}</span>
            <div className="min-w-0">
              <p className="text-sm font-medium leading-tight">{item.label}</p>
              <p
                className="text-xs leading-tight mt-0.5"
                style={{ color: isActive ? 'rgba(255,255,255,0.5)' : '#666687' }}
              >
                {item.desc}
              </p>
            </div>
          </Link>
        );
      })}

      {siteSlug && (
        <a
          href={`/site/${siteSlug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-3 px-3 py-2.5 rounded-md"
          style={{ color: '#C0C0CF' }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          <div>
            <p className="text-sm font-medium leading-tight">公開網址</p>
            <p className="text-xs leading-tight mt-0.5" style={{ color: '#666687' }}>開新分頁查看</p>
          </div>
        </a>
      )}
    </div>
  );
}
