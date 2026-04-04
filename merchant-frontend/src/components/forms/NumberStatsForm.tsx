'use client';

import { Input, Textarea, Field, AddButton, RemoveButton, LayoutToggle, type FormProps } from './shared';

const brandBgIcon = <div className="w-6 h-4 rounded" style={{ background: 'var(--color-primary,#4945FF)' }}/>;
const darkBgIcon  = <div className="w-6 h-4 rounded" style={{ background: '#1C1C37' }}/>;
const accentBgIcon= <div className="w-6 h-4 rounded" style={{ background: '#F5A623' }}/>;
const whiteBgIcon = <div className="w-6 h-4 rounded border" style={{ background: 'white' }}/>;
const grayBgIcon  = <div className="w-6 h-4 rounded border" style={{ background: '#F4F4F6' }}/>;

type StatItem = { number: string; unit?: string; label: string; description?: string };

export function NumberStatsForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const items   = (content.items   as StatItem[]) ?? [];
  const bgStyle = (content.bgStyle as string) ?? 'brand';

  const updateItem = (i: number, patch: Partial<StatItem>) => {
    const next = [...items]; next[i] = { ...next[i], ...patch }; set('items', next);
  };

  return (
    <div>
      <LayoutToggle label="背景色" value={bgStyle} onChange={v => set('bgStyle', v)}
        options={[
          { value: 'brand',  label: '品牌色', icon: brandBgIcon  },
          { value: 'accent', label: '強調色', icon: accentBgIcon },
          { value: 'dark',   label: '深色',   icon: darkBgIcon   },
          { value: 'white',  label: '白底',   icon: whiteBgIcon  },
          { value: 'gray',   label: '灰底',   icon: grayBgIcon   },
        ]}
      />
      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />
      <Field label="標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="首家電商服務上市公司" />
      </Field>
      <Field label="副標題">
        <Textarea value={(content.subtitle as string) ?? ''} onChange={v => set('subtitle', v)} rows={2} placeholder="股票代號 2949" />
      </Field>
      <div className="mb-5">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>數字統計</p>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
              <div className="flex gap-2 px-2 py-2 items-center" style={{ background: '#F6F6F9', borderBottom: '1px solid #DCDCE4' }}>
                <input type="text" value={item.number}
                  onChange={e => updateItem(i, { number: e.target.value })}
                  placeholder="200" className="w-20 text-sm px-2 py-1.5 rounded-sm outline-none font-bold"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
                <input type="text" value={item.unit ?? ''}
                  onChange={e => updateItem(i, { unit: e.target.value })}
                  placeholder="+" className="w-12 text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
                <input type="text" value={item.label}
                  onChange={e => updateItem(i, { label: e.target.value })}
                  placeholder="國際品牌" className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
                <RemoveButton onClick={() => set('items', items.filter((_, fi) => fi !== i))} />
              </div>
              <div className="px-2 py-2">
                <input type="text" value={item.description ?? ''}
                  onChange={e => updateItem(i, { description: e.target.value })}
                  placeholder="補充說明（選填）"
                  className="w-full text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
              </div>
            </div>
          ))}
        </div>
        <AddButton onClick={() => set('items', [...items, { number: '', label: '' }])} label="新增數字" />
      </div>
      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />
      <Field label="CTA 按鈕文字" hint="留空則不顯示">
        <Input value={(content.ctaText as string) ?? ''} onChange={v => set('ctaText', v)} placeholder="了解更多 →" />
      </Field>
      <Field label="CTA 按鈕連結">
        <Input value={(content.ctaLink as string) ?? ''} onChange={v => set('ctaLink', v)} placeholder="#contact" />
      </Field>
    </div>
  );
}
