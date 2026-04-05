'use client';

import { Input, Field, AddButton, RemoveButton, LayoutToggle, type FormProps } from './shared';

const NavIcon = ({ style }: { style: 'white' | 'dark' | 'transparent' | 'brand' }) => {
  const bg = style === 'white' ? 'white' : style === 'dark' ? '#1C1C37' : style === 'brand' ? '#E8820C' : 'transparent';
  const stroke = style === 'white' ? '#32324D' : 'white';
  return (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5">
      <rect x="2" y="2" width="36" height="22" rx="2" fill={bg}
        stroke={style === 'transparent' ? '#999' : 'none'} strokeWidth="1"
        strokeDasharray={style === 'transparent' ? '3 2' : '0'}/>
      <rect x="5" y="6" width="8" height="8" rx="1.5" fill={stroke} opacity="0.25"/>
      <rect x="16" y="10" width="6" height="2" rx="1" fill={stroke} opacity="0.6"/>
      <rect x="24" y="10" width="6" height="2" rx="1" fill={stroke} opacity="0.6"/>
      <circle cx="34" cy="11" r="2.5" fill={stroke} opacity="0.3"/>
    </svg>
  );
};

type NavGrandchild = { label: string; url: string };
type NavChild = { label: string; url: string; hasDropdown?: boolean; children?: NavGrandchild[] };
type NavLink  = { label: string; url: string; hasDropdown?: boolean; children?: NavChild[] };

export function NavbarForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const toggle = (key: string) => set(key, !content[key]);
  const links = (content.links as NavLink[]) ?? [];
  const navStyle = (content.style as string) ?? 'white';
  const height = (content.height as number) ?? 100;

  // ── L1 helpers ──────────────────────────────────────────────────
  const updateLink = (i: number, patch: Partial<NavLink>) => {
    const u = [...links]; u[i] = { ...u[i], ...patch }; set('links', u);
  };

  // ── L2 helpers ──────────────────────────────────────────────────
  const addChild = (i: number) => {
    updateLink(i, { children: [...(links[i].children ?? []), { label: '', url: '' }] });
  };
  const updateChild = (i: number, ci: number, patch: Partial<NavChild>) => {
    const children = [...(links[i].children ?? [])];
    children[ci] = { ...children[ci], ...patch };
    updateLink(i, { children });
  };
  const removeChild = (i: number, ci: number) => {
    updateLink(i, { children: (links[i].children ?? []).filter((_, fi) => fi !== ci) });
  };

  // ── L3 helpers ──────────────────────────────────────────────────
  const addGrandchild = (i: number, ci: number) => {
    const gc = [...((links[i].children?.[ci]?.children) ?? []), { label: '', url: '' }];
    updateChild(i, ci, { children: gc });
  };
  const updateGrandchild = (i: number, ci: number, gi: number, patch: Partial<NavGrandchild>) => {
    const gc = [...((links[i].children?.[ci]?.children) ?? [])];
    gc[gi] = { ...gc[gi], ...patch };
    updateChild(i, ci, { children: gc });
  };
  const removeGrandchild = (i: number, ci: number, gi: number) => {
    const gc = ((links[i].children?.[ci]?.children) ?? []).filter((_, fi) => fi !== gi);
    updateChild(i, ci, { children: gc });
  };

  return (
    <div>
      <LayoutToggle label="背景樣式" value={navStyle} onChange={v => set('style', v)}
        options={[
          { value: 'white',       label: '白底',   icon: <NavIcon style="white" /> },
          { value: 'brand',       label: '品牌色', icon: <NavIcon style="brand" /> },
          { value: 'dark',        label: '深色',   icon: <NavIcon style="dark" /> },
          { value: 'transparent', label: '透明',   icon: <NavIcon style="transparent" /> },
        ]}
      />

      {/* Height slider */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>導覽列高度</p>
          <span className="text-xs font-mono" style={{ color: '#666' }}>{height}px</span>
        </div>
        <input type="range" min={48} max={200} step={4} value={height}
          onChange={e => set('height', Number(e.target.value))}
          className="w-full" style={{ accentColor: '#4945FF' }}
        />
        <div className="flex justify-between text-xs mt-0.5" style={{ color: '#8E8EA9' }}>
          <span>48px</span><span>200px</span>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '16px' }} />

      {/* Logo display */}
      <div className="mb-5">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>Logo 顯示</p>
        <div className="grid grid-cols-3 gap-2">
          {([
            { value: 'full',      label: '圖示＋文字' },
            { value: 'icon-only', label: '僅圖示' },
            { value: 'hidden',    label: '隱藏' },
          ] as { value: string; label: string }[]).map(opt => {
            const logoDisplay = (content.logoDisplay as string) ?? 'full';
            const active = logoDisplay === opt.value;
            return (
              <button key={opt.value} type="button"
                onClick={() => set('logoDisplay', opt.value)}
                className="px-2 py-2 text-xs rounded-sm border transition-all"
                style={{
                  borderColor: active ? '#4945FF' : '#DCDCE4',
                  background: active ? '#EAE9FF' : 'white',
                  color: active ? '#4945FF' : '#32324D',
                  fontWeight: active ? 600 : 400,
                }}>
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '16px' }} />

      <div className="mb-5">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>顯示功能</p>
        <div className="grid grid-cols-2 gap-2">
          {([
            { key: 'showSearch',   label: '搜尋欄' },
            { key: 'showAccount',  label: '會員圖示' },
            { key: 'showCart',     label: '購物車' },
            { key: 'showWishlist', label: '收藏圖示' },
          ] as { key: string; label: string }[]).map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2 px-3 py-2 rounded-sm cursor-pointer select-none"
              style={{ border: '1px solid #DCDCE4', background: content[key] ? '#EAE9FF' : 'white' }}>
              <input type="checkbox" checked={!!content[key]} onChange={() => toggle(key)} className="accent-indigo-600" />
              <span className="text-xs font-medium" style={{ color: '#32324D' }}>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {content.showSearch && (
        <Field label="搜尋欄提示文字">
          <Input value={(content.searchPlaceholder as string) ?? ''} onChange={v => set('searchPlaceholder', v)} placeholder="搜尋商品" />
        </Field>
      )}

      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '16px' }} />

      <div className="mb-4">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>導覽連結</p>
        <div className="space-y-2">
          {links.map((link, i) => (
            <div key={i} className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>

              {/* ── L1 row ── */}
              <div className="flex gap-2 items-center px-2 py-2" style={{ background: '#F6F6F9' }}>
                <input value={link.label}
                  onChange={e => updateLink(i, { label: e.target.value })}
                  placeholder="標籤名稱" className="text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '90px', background: 'white' }}
                />
                <input value={link.url}
                  onChange={e => updateLink(i, { url: e.target.value })}
                  placeholder="#section 或 https://..." className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D', background: 'white' }}
                />
                <RemoveButton onClick={() => set('links', links.filter((_, fi) => fi !== i))} />
              </div>

              {/* L1 → dropdown toggle */}
              <label className="flex items-center gap-2 px-3 py-1.5 cursor-pointer text-xs"
                style={{ color: '#666687', borderTop: '1px solid #DCDCE4' }}>
                <input type="checkbox" checked={!!link.hasDropdown}
                  onChange={e => updateLink(i, { hasDropdown: e.target.checked })}
                  className="accent-indigo-600"
                />
                顯示下拉箭頭
              </label>

              {/* ── L2 items ── */}
              {link.hasDropdown && (
                <div style={{ background: '#FAFAFA', borderTop: '1px solid #DCDCE4' }}>
                  <div className="px-3 pt-2 pb-1">
                    <p className="text-xs mb-1.5 font-medium" style={{ color: '#8E8EA9' }}>▾ 第二層連結</p>
                    <div className="space-y-2">
                      {(link.children ?? []).map((child, ci) => (
                        <div key={ci} className="rounded-sm overflow-hidden"
                          style={{ border: '1px solid #DCDCE4', background: 'white' }}>

                          {/* L2 row */}
                          <div className="flex gap-2 items-center px-2 py-1.5">
                            <input value={child.label}
                              onChange={e => updateChild(i, ci, { label: e.target.value })}
                              placeholder="名稱" className="text-xs px-2 py-1.5 rounded-sm outline-none"
                              style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '72px', background: 'white' }}
                            />
                            <input value={child.url}
                              onChange={e => updateChild(i, ci, { url: e.target.value })}
                              placeholder="/page" className="flex-1 text-xs px-2 py-1.5 rounded-sm outline-none"
                              style={{ border: '1px solid #DCDCE4', color: '#32324D', background: 'white' }}
                            />
                            <RemoveButton onClick={() => removeChild(i, ci)} />
                          </div>

                          {/* L2 → flyout toggle */}
                          <label className="flex items-center gap-2 px-3 py-1 cursor-pointer text-xs"
                            style={{ color: '#8E8EA9', borderTop: '1px solid #F0F0F0' }}>
                            <input type="checkbox" checked={!!child.hasDropdown}
                              onChange={e => updateChild(i, ci, { hasDropdown: e.target.checked })}
                              className="accent-indigo-600"
                            />
                            向右展開第三層
                          </label>

                          {/* ── L3 items ── */}
                          {child.hasDropdown && (
                            <div className="px-3 pb-2" style={{ background: '#F6F6F9', borderTop: '1px solid #F0F0F0' }}>
                              <p className="text-xs mt-1.5 mb-1 font-medium" style={{ color: '#8E8EA9' }}>▸ 第三層連結</p>
                              <div className="space-y-1.5">
                                {(child.children ?? []).map((gc, gi) => (
                                  <div key={gi} className="flex gap-2 items-center">
                                    <input value={gc.label}
                                      onChange={e => updateGrandchild(i, ci, gi, { label: e.target.value })}
                                      placeholder="名稱" className="text-xs px-2 py-1.5 rounded-sm outline-none"
                                      style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '72px', background: 'white' }}
                                    />
                                    <input value={gc.url}
                                      onChange={e => updateGrandchild(i, ci, gi, { url: e.target.value })}
                                      placeholder="/page" className="flex-1 text-xs px-2 py-1.5 rounded-sm outline-none"
                                      style={{ border: '1px solid #DCDCE4', color: '#32324D', background: 'white' }}
                                    />
                                    <RemoveButton onClick={() => removeGrandchild(i, ci, gi)} />
                                  </div>
                                ))}
                              </div>
                              <button onClick={() => addGrandchild(i, ci)}
                                className="mt-1.5 flex items-center gap-1 text-xs font-medium"
                                style={{ color: '#4945FF' }}>
                                <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
                                  <path d="M12 5v14M5 12h14"/>
                                </svg>
                                新增第三層
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <button onClick={() => addChild(i)}
                      className="mt-2 flex items-center gap-1 text-xs font-medium"
                      style={{ color: '#4945FF' }}>
                      <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <path d="M12 5v14M5 12h14"/>
                      </svg>
                      新增第二層
                    </button>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
        <AddButton onClick={() => set('links', [...links, { label: '', url: '' }])} label="新增連結" />
      </div>

      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '16px' }} />

      <Field label="CTA 按鈕文字" hint="留空則不顯示">
        <Input value={(content.ctaText as string) ?? ''} onChange={v => set('ctaText', v)} placeholder="立即購買" />
      </Field>
      <Field label="CTA 按鈕連結">
        <Input value={(content.ctaLink as string) ?? ''} onChange={v => set('ctaLink', v)} placeholder="#contact" />
      </Field>
      {content.showCart && (
        <Field label="購物車連結">
          <Input value={(content.cartLink as string) ?? ''} onChange={v => set('cartLink', v)} placeholder="/cart" />
        </Field>
      )}
      {content.showAccount && (
        <Field label="會員頁連結">
          <Input value={(content.accountLink as string) ?? ''} onChange={v => set('accountLink', v)} placeholder="/account" />
        </Field>
      )}
      {content.showWishlist && (
        <Field label="收藏頁連結">
          <Input value={(content.wishlistLink as string) ?? ''} onChange={v => set('wishlistLink', v)} placeholder="/wishlist" />
        </Field>
      )}
    </div>
  );
}
