'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';

interface NavGrandchild { label: string; url: string; }
interface NavChild { label: string; url: string; hasDropdown?: boolean; children?: NavGrandchild[]; }
interface NavLink  { label: string; url: string; hasDropdown?: boolean; children?: NavChild[]; }

interface Props { block: BlockData; merchant?: MerchantData; }

export function NavbarRenderer({ block, merchant }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  // L1 dropdown: which top-level link index is open
  const [openL1, setOpenL1] = useState<number | null>(null);
  // L2 flyout: which child is open { l: L1 index, c: L2 index }
  const [openL2, setOpenL2] = useState<{ l: number; c: number } | null>(null);
  // Mobile accordion: which L1 / L2 indices are expanded
  const [mobileL1Open, setMobileL1Open] = useState<Set<number>>(new Set());
  const [mobileL2Open, setMobileL2Open] = useState<Set<string>>(new Set());

  const toggleMobileL1 = (i: number) =>
    setMobileL1Open(prev => { const s = new Set(prev); s.has(i) ? s.delete(i) : s.add(i); return s; });
  const toggleMobileL2 = (key: string) =>
    setMobileL2Open(prev => { const s = new Set(prev); s.has(key) ? s.delete(key) : s.add(key); return s; });

  const l1Timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const l2Timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openL1After  = (i: number)  => { if (l1Timer.current) clearTimeout(l1Timer.current); setOpenL1(i); };
  const closeL1After = ()           => { l1Timer.current = setTimeout(() => { setOpenL1(null); setOpenL2(null); }, 130); };
  const keepL1Open   = ()           => { if (l1Timer.current) clearTimeout(l1Timer.current); };

  const openL2After  = (l: number, c: number) => { if (l2Timer.current) clearTimeout(l2Timer.current); setOpenL2({ l, c }); };
  const closeL2After = ()                      => { l2Timer.current = setTimeout(() => setOpenL2(null), 130); };
  const keepL2Open   = ()                      => { if (l2Timer.current) clearTimeout(l2Timer.current); };

  const c = block.content as {
    links?: NavLink[];
    ctaText?: string;
    ctaLink?: string;
    style?: string;
    showSearch?: boolean;
    showAccount?: boolean;
    showCart?: boolean;
    showWishlist?: boolean;
    cartLink?: string;
    accountLink?: string;
    wishlistLink?: string;
    searchPlaceholder?: string;
    height?: number;
    logoDisplay?: string; // 'full' | 'icon-only' | 'hidden'
  } | undefined;

  const links       = c?.links ?? [];
  const ctaText     = c?.ctaText ?? '';
  const ctaLink     = c?.ctaLink ?? '#';
  const navStyle    = c?.style ?? 'white';
  const barHeight   = c?.height ?? 100;
  const logoDisplay = c?.logoDisplay ?? 'full'; // 'full' | 'icon-only' | 'hidden'

  const showSearch   = c?.showSearch   ?? false;
  const showAccount  = c?.showAccount  ?? false;
  const showCart     = c?.showCart     ?? false;
  const showWishlist = c?.showWishlist ?? false;

  const isBrand = navStyle === 'brand';
  const isDark  = navStyle === 'dark';
  const isLight = navStyle === 'white';

  const bg        = isBrand ? 'var(--color-primary, #E8820C)'
                  : isDark  ? 'var(--color-heading, #1C1C37)'
                  : navStyle === 'transparent' ? 'transparent'
                  : 'white';
  const textColor = isLight ? 'var(--color-heading, #1C1C37)' : 'white';
  const subColor  = isLight ? '#666' : 'rgba(255,255,255,0.75)';
  const border    = isLight ? '1px solid #EAEAEA' : 'none';
  const shadow    = isLight ? '0 1px 6px rgba(0,0,0,0.06)' : 'none';
  const searchBg  = isLight ? '#F4F4F6' : 'rgba(255,255,255,0.18)';

  const logoUrl = merchant?.logo ? getStrapiMedia(merchant.logo.url) : null;
  const name    = merchant?.name ?? '';

  return (
    <header className="sticky top-0 z-50" style={{ background: bg, borderBottom: border, boxShadow: shadow }}>
      {/* ── Main bar ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center gap-3" style={{ height: barHeight }}>

        {/* Logo */}
        {logoDisplay !== 'hidden' && (
          <a href="/" className="flex items-center gap-2 shrink-0 mr-4">
            {logoUrl ? (
              <Image
                src={logoUrl} alt={name} width={48} height={48}
                className="rounded-xl object-contain"
                style={{ background: isLight ? 'transparent' : 'rgba(255,255,255,0.18)', padding: '2px' }}
              />
            ) : (
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                style={{ background: isLight ? 'var(--color-primary,#E8820C)' : 'rgba(255,255,255,0.25)', color: isLight ? 'white' : textColor }}>
                {name.slice(0, 1)}
              </div>
            )}
            {logoDisplay === 'full' && name && (
              <span className="text-sm font-bold whitespace-nowrap leading-tight" style={{ color: textColor }}>
                {name}
              </span>
            )}
          </a>
        )}

        {/* ── Desktop nav ── */}
        <nav className="hidden md:flex items-center gap-0.5 flex-1 min-w-0">
          {links.map((link, i) => {
            const hasL2 = link.hasDropdown && (link.children?.length ?? 0) > 0;
            return (
              <div key={i} className="relative shrink-0"
                onMouseEnter={() => openL1After(i)}
                onMouseLeave={closeL1After}
              >
                {/* L1 link */}
                <a href={link.url}
                  className="flex items-center gap-0.5 px-3 py-2 text-sm font-medium whitespace-nowrap rounded transition-opacity hover:opacity-75"
                  style={{ color: textColor }}>
                  {link.label}
                  {link.hasDropdown && (
                    <svg viewBox="0 0 16 16" className="w-3 h-3 opacity-60 ml-0.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M4 6l4 4 4-4"/>
                    </svg>
                  )}
                </a>

                {/* L2 dropdown panel */}
                {hasL2 && openL1 === i && (
                  <div
                    className="absolute left-0 top-full pt-1.5 z-50"
                    style={{ minWidth: '180px' }}
                    onMouseEnter={keepL1Open}
                    onMouseLeave={closeL1After}
                  >
                    <div className="rounded-sm shadow-xl overflow-visible"
                      style={{ background: 'white', border: '1px solid #E0E0E0' }}>
                      {link.children!.map((child, ci) => {
                        const hasL3 = child.hasDropdown && (child.children?.length ?? 0) > 0;
                        return (
                          <div key={ci} className="relative"
                            onMouseEnter={() => hasL3 && openL2After(i, ci)}
                            onMouseLeave={() => hasL3 && closeL2After()}
                          >
                            {/* L2 row */}
                            <a href={child.url}
                              className="flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-gray-50"
                              style={{
                                color: '#1C1C37',
                                borderBottom: ci < link.children!.length - 1 ? '1px solid #F4F4F4' : 'none',
                              }}>
                              <span>{child.label}</span>
                              {hasL3 && (
                                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 opacity-50 ml-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5}>
                                  <path d="M6 4l4 4-4 4"/>
                                </svg>
                              )}
                            </a>

                            {/* L3 flyout panel (right side) */}
                            {hasL3 && openL2?.l === i && openL2?.c === ci && (
                              <div
                                className="absolute top-0 left-full pl-1.5 z-50"
                                style={{ minWidth: '180px' }}
                                onMouseEnter={keepL2Open}
                                onMouseLeave={closeL2After}
                              >
                                <div className="rounded-sm shadow-xl overflow-hidden"
                                  style={{ background: 'white', border: '1px solid #E0E0E0' }}>
                                  {child.children!.map((gc, gi) => (
                                    <a key={gi} href={gc.url}
                                      className="block px-4 py-2.5 text-sm transition-colors hover:bg-gray-50"
                                      style={{
                                        color: '#1C1C37',
                                        borderBottom: gi < child.children!.length - 1 ? '1px solid #F4F4F4' : 'none',
                                      }}>
                                      {gc.label}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-1 ml-auto shrink-0">

          {/* Inline search bar */}
          {showSearch && (
            <div className="flex items-center rounded-full overflow-hidden mr-1"
              style={{ background: searchBg, border: isLight ? '1px solid #E0E0E0' : 'none' }}>
              <input
                type="text"
                placeholder={c?.searchPlaceholder ?? '搜尋商品'}
                className="bg-transparent text-sm outline-none pl-4 pr-1 py-1.5 w-36"
                style={{ color: textColor }}
              />
              <button className="px-3 py-1.5 flex items-center justify-center transition-opacity hover:opacity-75"
                style={{ color: textColor }}>
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2}>
                  <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                </svg>
              </button>
            </div>
          )}

          {/* Icon group */}
          {(showWishlist || showAccount || showCart) && (
            <div className="flex items-center" style={{ gap: '2px' }}>
              {showWishlist && (
                <IconBtn href={c?.wishlistLink ?? '#'} title="收藏" textColor={textColor}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                  </svg>
                </IconBtn>
              )}
              {showAccount && (
                <IconBtn href={c?.accountLink ?? '#'} title="會員" textColor={textColor}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </IconBtn>
              )}
              {showCart && (
                <a href={c?.cartLink ?? '#'} title="購物車"
                  className="relative flex items-center justify-center w-9 h-9 rounded-lg transition-opacity hover:opacity-75"
                  style={{ color: textColor }}>
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <path d="M16 10a4 4 0 01-8 0"/>
                  </svg>
                  <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-0.5 rounded-full flex items-center justify-center text-xs font-bold leading-none"
                    style={{ background: isLight ? 'var(--color-primary,#E8820C)' : 'white', color: isLight ? 'white' : 'var(--color-primary,#E8820C)' }}>
                    0
                  </span>
                </a>
              )}
            </div>
          )}

          {/* CTA button */}
          {ctaText && (
            <a href={ctaLink}
              className="ml-2 px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-opacity hover:opacity-90"
              style={{
                background: isLight ? 'var(--color-primary,#E8820C)' : 'white',
                color: isLight ? 'white' : 'var(--color-primary,#E8820C)',
              }}>
              {ctaText}
            </a>
          )}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(v => !v)} className="md:hidden ml-auto p-2" style={{ color: textColor }} aria-label="選單">
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}><path d="M18 6L6 18M6 6l12 12"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
      </div>

      {/* ── Mobile: Left drawer overlay ── */}
      <div
        className="md:hidden fixed inset-0 z-40 bg-black/40 transition-opacity duration-250"
        style={{ opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? 'auto' : 'none' }}
        onClick={() => setMobileOpen(false)}
      />

      {/* ── Mobile: Left sidebar drawer ── */}
      <div
        className="md:hidden fixed top-0 left-0 bottom-0 z-50 w-72 overflow-y-auto flex flex-col"
        style={{
          background: bg === 'transparent' ? '#fff' : bg,
          transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.25s ease-out',
          boxShadow: '4px 0 24px rgba(0,0,0,0.18)',
        }}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-4 py-3 shrink-0"
          style={{ borderBottom: isLight ? '1px solid #EAEAEA' : '1px solid rgba(255,255,255,0.15)', minHeight: '56px' }}>
          <span className="text-sm font-semibold" style={{ color: isLight ? '#1C1C37' : 'white' }}>選單</span>
          <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg transition-opacity hover:opacity-70"
            style={{ color: isLight ? '#1C1C37' : 'white' }} aria-label="關閉">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Search */}
        {showSearch && (
          <div className="px-4 py-3 shrink-0" style={{ borderBottom: isLight ? '1px solid #EAEAEA' : '1px solid rgba(255,255,255,0.12)' }}>
            <div className="flex items-center rounded-full overflow-hidden"
              style={{ background: isLight ? '#F4F4F6' : 'rgba(255,255,255,0.18)', border: isLight ? '1px solid #E0E0E0' : 'none' }}>
              <input type="text" placeholder={c?.searchPlaceholder ?? '搜尋商品'}
                className="flex-1 bg-transparent text-sm outline-none pl-4 py-2"
                style={{ color: isLight ? '#32324D' : 'white' }} />
              <button className="px-3 py-2" style={{ color: isLight ? '#666' : 'rgba(255,255,255,0.7)' }}>
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              </button>
            </div>
          </div>
        )}

        {/* Nav links — accordion */}
        <nav className="flex-1 overflow-y-auto">
          {links.map((link, i) => {
            const hasL2 = link.hasDropdown && (link.children?.length ?? 0) > 0;
            const l1Expanded = mobileL1Open.has(i);
            const dividerColor = isLight ? '#EAEAEA' : 'rgba(255,255,255,0.1)';
            return (
              <div key={i} style={{ borderBottom: `1px solid ${dividerColor}` }}>
                {/* L1 */}
                <div className="flex items-center">
                  <a href={hasL2 ? undefined : link.url}
                    onClick={hasL2 ? () => toggleMobileL1(i) : () => setMobileOpen(false)}
                    className="flex-1 flex items-center px-5 py-4 text-sm font-medium cursor-pointer"
                    style={{ color: isLight ? '#1C1C37' : 'white' }}>
                    {link.label}
                  </a>
                  {hasL2 && (
                    <button onClick={() => toggleMobileL1(i)} className="px-4 py-4"
                      style={{ color: isLight ? '#666' : 'rgba(255,255,255,0.6)' }}>
                      <svg viewBox="0 0 16 16" className="w-4 h-4 transition-transform duration-200"
                        style={{ transform: l1Expanded ? 'rotate(180deg)' : 'none' }}
                        fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M4 6l4 4 4-4"/>
                      </svg>
                    </button>
                  )}
                </div>

                {/* L2 accordion */}
                {hasL2 && l1Expanded && (
                  <div style={{ background: isLight ? '#F7F7FA' : 'rgba(0,0,0,0.12)' }}>
                    {link.children!.map((child, ci) => {
                      const hasL3 = child.hasDropdown && (child.children?.length ?? 0) > 0;
                      const l2Key = `${i}-${ci}`;
                      const l2Expanded = mobileL2Open.has(l2Key);
                      return (
                        <div key={ci} style={{ borderTop: `1px solid ${isLight ? '#EFEFEF' : 'rgba(255,255,255,0.07)'}` }}>
                          <div className="flex items-center">
                            <a href={hasL3 ? undefined : child.url}
                              onClick={hasL3 ? () => toggleMobileL2(l2Key) : () => setMobileOpen(false)}
                              className="flex-1 flex items-center gap-2 pl-8 pr-4 py-3 text-sm cursor-pointer"
                              style={{ color: isLight ? '#555' : 'rgba(255,255,255,0.8)' }}>
                              <svg viewBox="0 0 16 16" className="w-3 h-3 opacity-40 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}><path d="M5 8h6"/></svg>
                              {child.label}
                            </a>
                            {hasL3 && (
                              <button onClick={() => toggleMobileL2(l2Key)} className="px-4 py-3"
                                style={{ color: isLight ? '#666' : 'rgba(255,255,255,0.5)' }}>
                                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 transition-transform duration-200"
                                  style={{ transform: l2Expanded ? 'rotate(180deg)' : 'none' }}
                                  fill="none" stroke="currentColor" strokeWidth={2}><path d="M4 6l4 4 4-4"/></svg>
                              </button>
                            )}
                          </div>
                          {hasL3 && l2Expanded && child.children!.map((gc, gi) => (
                            <a key={gi} href={gc.url} onClick={() => setMobileOpen(false)}
                              className="flex items-center pl-14 pr-4 py-2.5 text-xs"
                              style={{ color: isLight ? '#777' : 'rgba(255,255,255,0.65)', borderTop: `1px solid ${isLight ? '#F4F4F4' : 'rgba(255,255,255,0.05)'}` }}>
                              <svg viewBox="0 0 16 16" className="w-2.5 h-2.5 mr-2 opacity-30 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 4l4 4-4 4"/></svg>
                              {gc.label}
                            </a>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Drawer footer — icons + CTA */}
        <div className="px-4 py-4 shrink-0 flex items-center gap-3 flex-wrap"
          style={{ borderTop: isLight ? '1px solid #EAEAEA' : '1px solid rgba(255,255,255,0.15)' }}>
          {showWishlist && (
            <a href={c?.wishlistLink ?? '#'} style={{ color: isLight ? '#1C1C37' : 'white' }}>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
            </a>
          )}
          {showAccount && (
            <a href={c?.accountLink ?? '#'} style={{ color: isLight ? '#1C1C37' : 'white' }}>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </a>
          )}
          {showCart && (
            <a href={c?.cartLink ?? '#'} style={{ color: isLight ? '#1C1C37' : 'white' }}>
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            </a>
          )}
          {ctaText && (
            <a href={ctaLink} onClick={() => setMobileOpen(false)}
              className="ml-auto px-5 py-2 text-sm font-semibold rounded-full whitespace-nowrap"
              style={{ background: isLight ? 'var(--color-primary,#E8820C)' : 'white', color: isLight ? 'white' : 'var(--color-primary,#E8820C)' }}>
              {ctaText}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

function IconBtn({ href, title, textColor, children }: { href: string; title: string; textColor: string; children: React.ReactNode }) {
  return (
    <a href={href} title={title}
      className="flex items-center justify-center w-9 h-9 rounded-lg transition-opacity hover:opacity-75"
      style={{ color: textColor }}>
      {children}
    </a>
  );
}
