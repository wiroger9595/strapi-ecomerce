'use client';

import { Input, Textarea, Field, AddButton, RemoveButton, Divider, ImageUploader, type FormProps } from './shared';

type Stat = { label: string; value: string };

export function GalleryForm({ content, onChange, images, onImagesChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const stats = (content.stats as Stat[]) ?? [];

  return (
    <div>
      <ImageUploader images={images} onChange={onImagesChange} label="藝廊圖片 / 影片"
        hint="可上傳多張（圖片或影片），依序排列顯示" multiple acceptVideo />
      <Divider />
      <Field label="標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="精選案例" />
      </Field>
      <Field label="說明">
        <Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} />
      </Field>
      <div className="mb-5">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>數據列（選填）</p>
        <div className="space-y-2">
          {stats.map((s, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input type="text" value={s.value}
                onChange={e => { const u = [...stats]; u[i] = { ...u[i], value: e.target.value }; set('stats', u); }}
                placeholder="+126%" className="w-20 text-sm px-2 py-1.5 rounded-sm outline-none"
                style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
              />
              <input type="text" value={s.label}
                onChange={e => { const u = [...stats]; u[i] = { ...u[i], label: e.target.value }; set('stats', u); }}
                placeholder="點擊率" className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
              />
              <RemoveButton onClick={() => set('stats', stats.filter((_, fi) => fi !== i))} />
            </div>
          ))}
        </div>
        <AddButton onClick={() => set('stats', [...stats, { value: '', label: '' }])} label="新增數據" />
      </div>
    </div>
  );
}
