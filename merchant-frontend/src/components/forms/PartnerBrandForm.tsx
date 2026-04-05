'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { getStrapiMedia } from '@/lib/strapi';
import { uploadImageAction } from '@/actions/upload';
import { Input, Textarea, Field, AddButton, RemoveButton, type FormProps } from './shared';

type PartnerItem = { name: string; description?: string; logoUrl?: string; logoId?: number; link?: string };

function PartnerItemCard({ item, onUpdate, onDelete }: {
  item: PartnerItem;
  onUpdate: (patch: Partial<PartnerItem>) => void;
  onDelete: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const imgSrc = item.logoUrl ? (getStrapiMedia(item.logoUrl) ?? item.logoUrl) : null;

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('files', e.target.files[0]);
      const uploaded = await uploadImageAction(fd);
      onUpdate({ logoId: uploaded[0].id, logoUrl: uploaded[0].url });
    } finally { setUploading(false); e.target.value = ''; }
  };

  return (
    <div className="rounded-sm overflow-hidden p-3" style={{ border: '1px solid #DCDCE4', background: '#FAFAFA' }}>
      <div className="flex gap-3 mb-2">
        {/* Logo box */}
        <div className="w-16 h-16 shrink-0 rounded bg-white border flex items-center justify-center relative group"
          style={{ border: '1px solid #DCDCE4' }}>
          {imgSrc ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc} alt="" className="w-14 h-14 object-contain" />
              <button type="button" onClick={() => onUpdate({ logoId: undefined, logoUrl: undefined })}
                className="absolute -top-2 -right-2 p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(208,43,32,0.85)' }}>
                <svg viewBox="0 0 24 24" className="w-2.5 h-2.5" fill="none" stroke="white" strokeWidth={3}><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </>
          ) : (
            <label className="text-xs text-center cursor-pointer p-1" style={{ color: '#8E8EA9' }}>
              {uploading ? '中...' : '上傳'}
              <input type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={handleFile} />
            </label>
          )}
        </div>
        {/* Info */}
        <div className="flex-1 flex flex-col gap-1.5">
          <input type="text" value={item.name}
            onChange={e => onUpdate({ name: e.target.value })}
            placeholder="品牌名稱"
            className="text-sm px-2 py-1 rounded-sm outline-none"
            style={{ border: '1px solid #DCDCE4', color: '#32324D', background: 'white' }}
          />
          <input type="text" value={item.link || ''}
            onChange={e => onUpdate({ link: e.target.value })}
            placeholder="網站連結（可選）"
            className="text-xs px-2 py-0.5 rounded-sm outline-none"
            style={{ border: '1px solid #DCDCE4', color: '#666', background: 'white' }}
          />
        </div>
        <RemoveButton onClick={onDelete} />
      </div>
      <textarea value={item.description || ''}
        onChange={e => onUpdate({ description: e.target.value })}
        placeholder="合作簡介（可選）"
        rows={2}
        className="w-full text-xs px-2 py-1 rounded-sm outline-none"
        style={{ border: '1px solid #DCDCE4', color: '#555', background: 'white' }}
      />
    </div>
  );
}

export function PartnerBrandForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const items = (content.items as PartnerItem[]) ?? [];

  const updateItem = (i: number, patch: Partial<PartnerItem>) => {
    const next = [...items]; next[i] = { ...next[i], ...patch }; set('items', next);
  };

  return (
    <div>
      <Field label="主標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="我們的合作夥伴" />
      </Field>
      <Field label="副標題">
        <Textarea value={(content.subtitle as string) ?? ''} onChange={v => set('subtitle', v)} placeholder="與業界領導者合作，共創未來" rows={2} />
      </Field>
      <div style={{ borderTop: '1px solid #DCDCE4', margin: '20px 0' }} />
      <div>
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>合作品牌</p>
        <div className="space-y-2">
          {items.map((item, i) => (
            <PartnerItemCard key={i} item={item}
              onUpdate={patch => updateItem(i, patch)}
              onDelete={() => set('items', items.filter((_, fi) => fi !== i))}
            />
          ))}
        </div>
        <AddButton onClick={() => set('items', [...items, { name: '' }])} label="新增品牌" />
      </div>
    </div>
  );
}
