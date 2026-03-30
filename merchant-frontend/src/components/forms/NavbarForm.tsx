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

type NavLink = { label: string; url: string; hasDropdown?: boolean };

export function NavbarForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const toggle = (key: string) => set(key, !content[key]);
  const links = (content.links as NavLink[]) ?? [];
  const navStyle = (content.style as string) ?? 'white';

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
              <div className="flex gap-2 items-center px-2 py-2" style={{ background: '#F6F6F9' }}>
                <input value={link.label}
                  onChange={e => { const u = [...links]; u[i] = { ...u[i], label: e.target.value }; set('links', u); }}
                  placeholder="標籤名稱" className="text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '90px', background: 'white' }}
                />
                <input value={link.url}
                  onChange={e => { const u = [...links]; u[i] = { ...u[i], url: e.target.value }; set('links', u); }}
                  placeholder="#section 或 https://..." className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D', background: 'white' }}
                />
                <RemoveButton onClick={() => set('links', links.filter((_, fi) => fi !== i))} />
              </div>
              <label className="flex items-center gap-2 px-3 py-1.5 cursor-pointer text-xs" style={{ color: '#666687' }}>
                <input type="checkbox" checked={!!link.hasDropdown}
                  onChange={e => { const u = [...links]; u[i] = { ...u[i], hasDropdown: e.target.checked }; set('links', u); }}
                  className="accent-indigo-600"
                />
                顯示下拉箭頭
              </label>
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
