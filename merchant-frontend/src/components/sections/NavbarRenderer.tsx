'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface NavLink { label: string; url: string; hasDropdown?: boolean; }

interface Props { block: BlockData; merchant?: MerchantData; }

export function NavbarRenderer({ block, merchant }: Props) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const c = block.content as {
    links?: NavLink[];
    ctaText?: string;
    ctaLink?: string;
    style?: string;        // 'white' | 'dark' | 'transparent' | 'brand'
    showSearch?: boolean;
    showAccount?: boolean;
    showCart?: boolean;
    showWishlist?: boolean;
    cartLink?: string;
    accountLink?: string;
    wishlistLink?: string;
    searchPlaceholder?: string;
  } | undefined;

  const links      = c?.links ?? [];
  const ctaText    = c?.ctaText ?? '';
  const ctaLink    = c?.ctaLink ?? '#contact';
  const navStyle   = c?.style ?? 'white';

  const showSearch   = c?.showSearch  ?? false;
  const showAccount  = c?.showAccount ?? false;
  const showCart     = c?.showCart    ?? false;
  const showWishlist = c?.showWishlist ?? false;

  const isBrand       = navStyle === 'brand';
  const isDark        = navStyle === 'dark';
  const isTransparent = navStyle === 'transparent';
  const isLight       = navStyle === 'white';

  const bg        = isBrand ? 'var(--color-primary, #E8820C)' :
                    isDark  ? 'var(--color-heading, #1C1C37)' :
                    isTransparent ? 'transparent' : 'white';
  const textColor = isLight ? 'var(--color-heading, #1C1C37)' : 'white';
  const borderColor = isLight ? '#EAEAEA' : 'rgba(255,255,255,0.15)';
  const borderStyle = isTransparent ? 'none' : `1px solid ${borderColor}`;
  const shadowStyle = isTransparent || isBrand ? 'none' : '0 1px 8px rgba(0,0,0,0.06)';
  const mobileBg  = isLight ? 'white' : isBrand ? 'var(--color-primary, #E8820C)' : isDark ? 'var(--color-heading, #1C1C37)' : 'rgba(0,0,0,0.8)';

  const logoUrl = merchant?.logo ? getStrapiMedia(merchant.logo.url) : null;
  const name    = merchant?.name ?? '';

  const IconBtn = ({ href, title, children }: { href: string; title: string; children: React.ReactNode }) => (
    <a
      href={href}
      title={title}
      className="relative flex items-center justify-center w-9 h-9 rounded-lg transition-opacity hover:opacity-70"
      style={{ color: textColor }}
    >
      {children}
    </a>
  );

  return (
    <header className="sticky top-0 z-50" style={{ background: bg, borderBottom: borderStyle, boxShadow: shadowStyle }}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 flex items-center gap-4">

        {/* Logo + Name */}
        <div className="flex items-center gap-2.5 shrink-0 mr-2">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={name}
              width={40}
              height={40}
              className="rounded-lg object-contain"
              style={{ background: isLight ? 'transparent' : 'rgba(255,255,255,0.15)', padding: logoUrl ? '2px' : 0 }}
            />
          ) : null}
          <span className="text-sm font-bold whitespace-nowrap" style={{ color: textColor }}>{name}</span>
        </div>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              className="flex items-center gap-0.5 px-3 py-2 text-sm font-medium rounded transition-opacity hover:opacity-75 whitespace-nowrap"
              style={{ color: textColor }}
            >
              {link.label}
              {link.hasDropdown && (
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M4 6l4 4 4-4"/>
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* Right: search + icons + cta */}
        <div className="hidden md:flex items-center gap-1 ml-auto shrink-0">
          {/* Search bar */}
          {showSearch && (
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-full" style={{ background: isLight ? '#F5F5F5' : 'rgba(255,255,255,0.15)' }}>
              <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke={textColor} strokeWidth={2}>
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder={c?.searchPlaceholder ?? '搜尋商品'}
                className="bg-transparent text-sm outline-none w-28"
                style={{ color: textColor }}
              />
            </div>
          )}

          {/* Wishlist */}
          {showWishlist && (
            <IconBtn href={c?.wishlistLink ?? '#'} title="收藏">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </IconBtn>
          )}

          {/* Account */}
          {showAccount && (
            <IconBtn href={c?.accountLink ?? '#'} title="會員">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </IconBtn>
          )}

          {/* Cart */}
          {showCart && (
            <a
              href={c?.cartLink ?? '#'}
              title="購物車"
              className="relative flex items-center justify-center w-9 h-9 transition-opacity hover:opacity-70"
              style={{ color: textColor }}
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <span
                className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold leading-none"
                style={{ background: isLight ? 'var(--color-primary, #E8820C)' : 'white', color: isLight ? 'white' : 'var(--color-primary, #E8820C)' }}
              >
                0
              </span>
            </a>
          )}

          {/* CTA button */}
          {ctaText && (
            <a
              href={ctaLink}
              className="ml-2 px-4 py-2 text-sm font-semibold rounded-full transition-opacity hover:opacity-90"
              style={{
                background: isLight ? 'var(--color-primary, #E8820C)' : 'white',
                color: isLight ? 'white' : 'var(--color-primary, #E8820C)',
              }}
            >
              {ctaText}
            </a>
          )}
        </div>

        {/* Mobile: search icon + hamburger */}
        <div className="md:hidden flex items-center gap-2 ml-auto">
          {showSearch && (
            <button onClick={() => setSearchOpen(v => !v)} style={{ color: textColor }}>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
            </button>
          )}
          <button onClick={() => setOpen(v => !v)} style={{ color: textColor }} aria-label="選單">
            {open ? (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      {searchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1" style={{ background: mobileBg }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded-full" style={{ background: isLight ? '#F5F5F5' : 'rgba(255,255,255,0.15)' }}>
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" stroke={textColor} strokeWidth={2}>
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              autoFocus
              type="text"
              placeholder={c?.searchPlaceholder ?? '搜尋商品'}
              className="flex-1 bg-transparent text-sm outline-none"
              style={{ color: textColor }}
            />
          </div>
        </div>
      )}

      {/* Mobile dropdown menu */}
      {open && (
        <div className="md:hidden pb-4" style={{ background: mobileBg, borderTop: borderStyle }}>
          {links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-sm font-medium border-b"
              style={{ color: textColor, borderColor }}
            >
              {link.label}
              {link.hasDropdown && (
                <svg viewBox="0 0 16 16" className="w-4 h-4 opacity-60" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M4 6l4 4 4-4"/>
                </svg>
              )}
            </a>
          ))}
          <div className="px-4 pt-3 flex items-center gap-3">
            {showWishlist && <a href={c?.wishlistLink ?? '#'} style={{ color: textColor }}><svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></a>}
            {showAccount && <a href={c?.accountLink ?? '#'} style={{ color: textColor }}><svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></a>}
            {showCart && <a href={c?.cartLink ?? '#'} style={{ color: textColor }}><svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></a>}
            {ctaText && (
              <a href={ctaLink} onClick={() => setOpen(false)}
                className="ml-auto px-4 py-2 text-sm font-semibold rounded-full"
                style={{ background: isLight ? 'var(--color-primary, #E8820C)' : 'white', color: isLight ? 'white' : 'var(--color-primary, #E8820C)' }}>
                {ctaText}
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
