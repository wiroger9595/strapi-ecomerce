'use client';

import type { MaterialCategory } from '@/lib/strapi';

interface Props {
  category: MaterialCategory;
  content: Record<string, unknown>;
  onChange: (content: Record<string, unknown>) => void;
}

/* ── Strapi-style shared primitives ── */
const inputCls = 'w-full px-3 py-2 text-sm rounded-sm outline-none transition-colors';
const inputStyle = {
  border: '1px solid #DCDCE4',
  color: '#32324D',
  background: '#FFFFFF',
};
const inputFocusStyle = {
  border: '1px solid #4945FF',
  boxShadow: '0 0 0 2px rgba(73,69,255,0.15)',
};

function Input({
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className={inputCls}
      style={inputStyle}
      onFocus={e => Object.assign(e.currentTarget.style, inputFocusStyle)}
      onBlur={e => Object.assign(e.currentTarget.style, inputStyle)}
    />
  );
}

function Textarea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`${inputCls} resize-none`}
      style={inputStyle}
      onFocus={e => Object.assign(e.currentTarget.style, inputFocusStyle)}
      onBlur={e => Object.assign(e.currentTarget.style, inputStyle)}
    />
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#32324D' }}>
        {label}
      </label>
      {children}
      {hint && <p className="text-xs mt-1.5" style={{ color: '#8E8EA9' }}>{hint}</p>}
    </div>
  );
}

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-xs font-medium mt-3 px-3 py-1.5 rounded-sm transition-colors"
      style={{ color: '#4945FF', border: '1px solid #C0BFFF', background: '#F0F0FF' }}
    >
      <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M12 5v14M5 12h14"/>
      </svg>
      {label}
    </button>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-1.5 rounded-sm transition-colors shrink-0"
      style={{ color: '#D02B20', border: '1px solid #F5C0BE', background: '#FFF0F0' }}
      title="刪除"
    >
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M18 6L6 18M6 6l12 12"/>
      </svg>
    </button>
  );
}

/* ── Category forms ── */

export function ContentForm({ category, content, onChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });

  if (category === 'Hero') {
    return (
      <div>
        <Field label="標題">
          <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="歡迎來到我們的網站" />
        </Field>
        <Field label="說明文字">
          <Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} placeholder="簡短介紹您的品牌或服務" rows={3} />
        </Field>
        <Field label="按鈕文字">
          <Input value={(content.buttonText as string) ?? ''} onChange={v => set('buttonText', v)} placeholder="了解更多" />
        </Field>
      </div>
    );
  }

  if (category === 'Features' || category === 'ProductGrid') {
    type Item = { icon?: string; title: string; description?: string };
    const items = (content.items as Item[]) ?? [];
    return (
      <div>
        <Field label="標題">
          <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="我們的特色" />
        </Field>
        <Field label="說明">
          <Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} />
        </Field>
        <div className="mb-5">
          <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>項目列表</p>
          <div className="space-y-2">
            {items.map((item, i) => (
              <div key={i} className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
                <div className="flex items-center gap-2 px-3 py-2" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
                  <input
                    type="text" maxLength={2}
                    value={item.icon ?? ''}
                    onChange={e => { const u = [...items]; u[i] = { ...u[i], icon: e.target.value }; set('items', u); }}
                    placeholder="✨"
                    className="w-10 text-center text-base px-1 py-0.5 rounded-sm outline-none"
                    style={{ border: '1px solid #DCDCE4', background: 'white' }}
                  />
                  <input
                    type="text"
                    value={item.title}
                    onChange={e => { const u = [...items]; u[i] = { ...u[i], title: e.target.value }; set('items', u); }}
                    placeholder="標題"
                    className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                    style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                  />
                  <RemoveButton onClick={() => set('items', items.filter((_, fi) => fi !== i))} />
                </div>
                <div className="px-3 py-2">
                  <Textarea
                    value={item.description ?? ''} rows={2}
                    onChange={e => { const u = [...items]; u[i] = { ...u[i], description: e }; set('items', u); }}
                    placeholder="描述文字"
                  />
                </div>
              </div>
            ))}
          </div>
          <AddButton onClick={() => set('items', [...items, { icon: '✨', title: '', description: '' }])} label="新增項目" />
        </div>
      </div>
    );
  }

  if (category === 'Gallery') {
    return (
      <div>
        <Field label="標題">
          <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="作品展示" />
        </Field>
        <Field label="說明">
          <Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} />
        </Field>
        <div
          className="flex items-start gap-3 p-4 rounded-sm text-sm"
          style={{ background: '#FFF3CD', border: '1px solid #FFE0B2', color: '#73530C' }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span>圖片請至 Strapi Admin 的此區塊上傳</span>
        </div>
      </div>
    );
  }

  if (category === 'Testimonials') {
    type Item = { name: string; role?: string; content: string };
    const items = (content.items as Item[]) ?? [];
    return (
      <div>
        <Field label="標題">
          <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="客戶評價" />
        </Field>
        <div className="mb-5">
          <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>評價項目</p>
          <div className="space-y-2">
            {items.map((item, i) => (
              <div key={i} className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
                <div className="flex items-center gap-2 px-3 py-2" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
                  <input type="text" value={item.name} onChange={e => { const u = [...items]; u[i] = { ...u[i], name: e.target.value }; set('items', u); }} placeholder="姓名"
                    className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                    style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                  />
                  <input type="text" value={item.role ?? ''} onChange={e => { const u = [...items]; u[i] = { ...u[i], role: e.target.value }; set('items', u); }} placeholder="職稱"
                    className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                    style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                  />
                  <RemoveButton onClick={() => set('items', items.filter((_, ti) => ti !== i))} />
                </div>
                <div className="px-3 py-2">
                  <Textarea value={item.content} rows={2} onChange={v => { const u = [...items]; u[i] = { ...u[i], content: v }; set('items', u); }} placeholder="評價內容" />
                </div>
              </div>
            ))}
          </div>
          <AddButton onClick={() => set('items', [...items, { name: '', role: '', content: '' }])} label="新增評價" />
        </div>
      </div>
    );
  }

  if (category === 'CTA') {
    return (
      <div>
        <Field label="標題"><Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="準備好了嗎？" /></Field>
        <Field label="說明"><Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} /></Field>
        <Field label="按鈕文字"><Input value={(content.buttonText as string) ?? ''} onChange={v => set('buttonText', v)} placeholder="立即聯絡" /></Field>
        <Field label="按鈕連結" hint="留空則連至頁面頂部">
          <Input value={(content.buttonLink as string) ?? ''} onChange={v => set('buttonLink', v)} placeholder="#contact" />
        </Field>
      </div>
    );
  }

  if (category === 'Contact') {
    return (
      <div>
        <Field label="標題"><Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="聯絡我們" /></Field>
        <Field label="說明"><Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} /></Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Email"><Input type="email" value={(content.email as string) ?? ''} onChange={v => set('email', v)} /></Field>
          <Field label="電話"><Input type="tel" value={(content.phone as string) ?? ''} onChange={v => set('phone', v)} /></Field>
        </div>
        <Field label="地址"><Input value={(content.address as string) ?? ''} onChange={v => set('address', v)} /></Field>
      </div>
    );
  }

  if (category === 'Footer') {
    type Link = { platform: string; url: string };
    const links = (content.socialLinks as Link[]) ?? [];
    const platforms = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn', 'YouTube', 'Line', 'TikTok'];
    return (
      <div>
        <Field label="版權文字" hint="留空則自動產生">
          <Input value={(content.copyright as string) ?? ''} onChange={v => set('copyright', v)} placeholder={`© ${new Date().getFullYear()} 品牌名稱`} />
        </Field>
        <div className="mb-5">
          <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>社群媒體連結</p>
          <div className="space-y-2">
            {links.map((link, i) => (
              <div key={i} className="flex gap-2 items-center">
                <select
                  value={link.platform}
                  onChange={e => { const u = [...links]; u[i] = { ...u[i], platform: e.target.value }; set('socialLinks', u); }}
                  className="text-sm px-2 py-2 rounded-sm outline-none shrink-0"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '120px' }}
                >
                  {platforms.map(p => <option key={p}>{p}</option>)}
                </select>
                <input type="url" value={link.url} onChange={e => { const u = [...links]; u[i] = { ...u[i], url: e.target.value }; set('socialLinks', u); }}
                  placeholder="https://..." className="flex-1 text-sm px-3 py-2 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
                />
                <RemoveButton onClick={() => set('socialLinks', links.filter((_, si) => si !== i))} />
              </div>
            ))}
          </div>
          <AddButton onClick={() => set('socialLinks', [...links, { platform: 'Instagram', url: '' }])} label="新增連結" />
        </div>
      </div>
    );
  }

  return <p className="text-sm" style={{ color: '#8E8EA9' }}>此區塊類型無可編輯欄位</p>;
}
