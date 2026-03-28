'use client';

import { useState } from 'react';
import { MerchantNav } from './MerchantNav';
import { logoutAction } from '@/actions/auth';

interface Props {
  merchantName?: string;
  userEmail?: string;
  siteSlug?: string;
  children: React.ReactNode;
}

export function MerchantShell({ merchantName, userEmail, siteSlug, children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F6F6F9' }}>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 w-64 flex flex-col shrink-0',
          'transform transition-transform duration-200',
          'lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
        style={{ background: '#1C1C37', borderRight: '1px solid #32324D' }}
      >
        {/* Brand */}
        <div className="px-5 py-5 flex items-center gap-3" style={{ borderBottom: '1px solid #32324D' }}>
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0"
            style={{ background: '#4945FF' }}
          >
            {merchantName?.[0]?.toUpperCase() ?? 'M'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-white font-semibold text-sm leading-tight truncate">
              {merchantName ?? '商家後台'}
            </p>
            <p className="text-xs leading-tight mt-0.5 truncate" style={{ color: '#8E8EA9' }}>
              {userEmail}
            </p>
          </div>
          {/* Close button on mobile */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden shrink-0 p-1 rounded"
            style={{ color: '#8E8EA9' }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: '#4A4A6A' }}>
            總覽
          </p>
          <MerchantNav siteSlug={siteSlug} />
        </nav>

        {/* Logout */}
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

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Mobile top bar */}
        <div
          className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white shrink-0"
          style={{ borderBottom: '1px solid #DCDCE4' }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            style={{ color: '#32324D' }}
            aria-label="開啟選單"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <span className="font-semibold text-sm" style={{ color: '#32324D' }}>
            {merchantName ?? '商家後台'}
          </span>
        </div>

        <main className="flex-1 overflow-hidden flex flex-col min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
