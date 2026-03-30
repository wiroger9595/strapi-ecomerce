'use client';

import { Field, Input, AddButton, RemoveButton, type FormProps } from './shared';

type Item = { number: string; unit?: string; label: string; description?: string };

export function TestimonialsForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const items = (content.items as Item[]) ?? [];

  return (
    <div>
      <Field label="標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="媒體投廣成績" />
      </Field>
      <div className="mb-5">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>數字卡片</p>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
              <div className="flex gap-2 px-3 py-2" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
                <input type="text" value={item.number}
                  onChange={e => { const u = [...items]; u[i] = { ...u[i], number: e.target.value }; set('items', u); }}
                  placeholder="300+" className="w-16 text-sm px-2 py-1 rounded-sm outline-none font-bold"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
                <input type="text" value={item.unit ?? ''}
                  onChange={e => { const u = [...items]; u[i] = { ...u[i], unit: e.target.value }; set('items', u); }}
                  placeholder="個" className="w-12 text-sm px-2 py-1 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
                <input type="text" value={item.label}
                  onChange={e => { const u = [...items]; u[i] = { ...u[i], label: e.target.value }; set('items', u); }}
                  placeholder="標籤" className="flex-1 text-sm px-2 py-1 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
                <RemoveButton onClick={() => set('items', items.filter((_, fi) => fi !== i))} />
              </div>
              <div className="px-3 py-2">
                <input type="text" value={item.description ?? ''}
                  onChange={e => { const u = [...items]; u[i] = { ...u[i], description: e.target.value }; set('items', u); }}
                  placeholder="補充說明"
                  className="w-full text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                />
              </div>
            </div>
          ))}
        </div>
        <AddButton onClick={() => set('items', [...items, { number: '', unit: '', label: '', description: '' }])} label="新增卡片" />
      </div>
    </div>
  );
}
