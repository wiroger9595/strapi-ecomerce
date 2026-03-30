'use client';

import { Input, Textarea, Field, AddButton, Divider, LayoutToggle, ProductItemCard, type FormProps } from './shared';

const grid2Icon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="2" width="17" height="22" rx="1.5" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
    <rect x="4" y="4" width="13" height="6" rx="1" opacity="0.3"/>
    <rect x="4" y="12" width="10" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="4" y="15" width="8" height="1.5" rx="0.75" opacity="0.4"/>
    <rect x="21" y="2" width="17" height="22" rx="1.5" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
    <rect x="23" y="4" width="13" height="6" rx="1" opacity="0.3"/>
    <rect x="23" y="12" width="10" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="23" y="15" width="8" height="1.5" rx="0.75" opacity="0.4"/>
  </svg>
);

const grid3Icon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    {[0, 1, 2].map(i => (
      <g key={i}>
        <rect x={2 + i * 13} y="2" width="11" height="22" rx="1" opacity="0.2" stroke="currentColor" strokeWidth="0.8" fill="none"/>
        <rect x={3 + i * 13} y="4" width="9" height="5" rx="0.8" opacity="0.3"/>
        <rect x={3 + i * 13} y="11" width="7" height="1.2" rx="0.6" opacity="0.5"/>
        <rect x={3 + i * 13} y="14" width="6" height="1.2" rx="0.6" opacity="0.4"/>
      </g>
    ))}
  </svg>
);

const listIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    {[0, 1, 2].map(i => (
      <g key={i}>
        <circle cx="6" cy={7 + i * 7} r="2.5" opacity="0.4"/>
        <rect x="12" y={5.5 + i * 7} width="14" height="1.5" rx="0.75" opacity="0.8"/>
        <rect x="12" y={8.5 + i * 7} width="20" height="1" rx="0.5" opacity="0.4"/>
      </g>
    ))}
  </svg>
);

type Item = { title: string; description?: string; imageId?: number; imageUrl?: string };

export function FeaturesForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const items = (content.items as Item[]) ?? [];
  const layout = (content.layout as string) ?? 'grid-2';

  const updateItem = (i: number, patch: Partial<Item>) => {
    const next = [...items];
    next[i] = { ...next[i], ...patch };
    set('items', next);
  };

  return (
    <div>
      <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
        options={[
          { value: 'grid-2', label: '2欄卡片', icon: grid2Icon },
          { value: 'grid-3', label: '3欄卡片', icon: grid3Icon },
          { value: 'list',   label: '條列式',  icon: listIcon },
        ]}
      />
      <Divider />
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
            <ProductItemCard
              key={i}
              item={item}
              onUpdate={patch => updateItem(i, patch)}
              onDelete={() => set('items', items.filter((_, fi) => fi !== i))}
            />
          ))}
        </div>
        <AddButton onClick={() => set('items', [...items, { title: '', description: '' }])} label="新增項目" />
      </div>
    </div>
  );
}
