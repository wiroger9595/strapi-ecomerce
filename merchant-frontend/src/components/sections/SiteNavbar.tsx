'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { MerchantData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface Props { merchant?: MerchantData; siteTitle?: string; }

export function SiteNavbar({ merchant, siteTitle }: Props) {
  const [open, setOpen] = useState(false);
  const logoUrl = merchant?.logo ? getStrapiMedia(merchant.logo.url) : null;
  const name = merchant?.name || siteTitle || '';

  return (
    <header className="sticky top-0 z-50 bg-white"
      style={{ borderBottom: '1px solid #EAEAEA', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo + name */}
        <div className="flex items-center gap-3">
          {logoUrl && (
            <Image src={logoUrl} alt={name} width={36} height={36} className="rounded-lg object-contain" />
          )}
          <span className="text-base font-semibold" style={{ color: 'var(--color-heading, #1C1C37)' }}>{name}</span>
        </div>

        {/* Desktop CTA */}
        <a href="#contact"
          className="hidden md:inline-block px-5 py-2 text-sm font-semibold text-white rounded transition-opacity hover:opacity-90"
          style={{ background: 'var(--color-primary, #E8820C)' }}>
          聯絡我們
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-md"
          style={{ color: '#32324D' }}
          onClick={() => setOpen(v => !v)}
          aria-label="開啟選單"
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white px-4 pb-4"
          style={{ borderTop: '1px solid #EAEAEA' }}>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block w-full text-center py-3 text-sm font-semibold text-white rounded transition-opacity hover:opacity-90"
            style={{ background: 'var(--color-primary, #E8820C)' }}
          >
            聯絡我們
          </a>
        </div>
      )}
    </header>
  );
}
