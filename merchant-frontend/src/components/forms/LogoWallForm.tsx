'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { getStrapiMedia } from '@/lib/strapi';
import { uploadImageAction } from '@/actions/upload';
import { Input, Textarea, Field, AddButton, RemoveButton, LayoutToggle, type FormProps } from './shared';

const col3Icon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    {[0,1,2].map(i=>(
      <rect key={i} x={2+i*13} y="4" width="11" height="18" rx="2" opacity={i===1?0.4:0.2} stroke="currentColor" strokeWidth="0.8" fill="none"/>
    ))}
  </svg>
);
const col4Icon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    {[0,1,2,3].map(i=>(
      <rect key={i} x={1+i*10} y="5" width="8" height="16" rx="1.5" opacity={i===1?0.5:0.2} stroke="currentColor" strokeWidth="0.8" fill="none"/>
    ))}
  </svg>
);
const col5Icon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    {[0,1,2,3,4].map(i=>(
      <rect key={i} x={1+i*8} y="6" width="6" height="14" rx="1" opacity={i===2?0.5:0.2} stroke="currentColor" strokeWidth="0.8" fill="none"/>
    ))}
  </svg>
);

type LogoItem = { name: string; color?: string; imageUrl?: string; imageId?: number };

function LogoItemCard({ item, onUpdate, onDelete }: {
  item: LogoItem;
  onUpdate: (patch: Partial<LogoItem>) => void;
  onDelete: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const imgSrc = item.imageUrl ? (getStrapiMedia(item.imageUrl) ?? item.imageUrl) : null;

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('files', e.target.files[0]);
      const uploaded = await uploadImageAction(fd);
      onUpdate({ imageId: uploaded[0].id, imageUrl: uploaded[0].url });
    } finally { setUploading(false); e.target.value = ''; }
  };

  return (
    <div className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
      {/* Image area */}
      {imgSrc ? (
        <div className="relative group h-12" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc} alt="" className="h-full mx-auto object-contain py-1" />
          <button type="button" onClick={() => onUpdate({ imageId: undefined, imageUrl: undefined })}
            className="absolute top-1 right-1 p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: 'rgba(208,43,32,0.85)' }}>
            <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="white" strokeWidth={2.5}><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
      ) : (
        <label className="flex items-center justify-center h-10 cursor-pointer text-xs"
          style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9', color: '#8E8EA9' }}>
          {uploading ? '上傳中...' : '上傳圖片（選填）'}
          <input type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={handleFile} />
        </label>
      )}
      {/* Name + color + delete */}
      <div className="flex items-center gap-2 px-2 py-1.5">
        <input type="text" value={item.name}
          onChange={e => onUpdate({ name: e.target.value })}
          placeholder="品牌名稱"
          className="flex-1 text-sm px-2 py-1 rounded-sm outline-none"
          style={{ border: '1px solid #DCDCE4', color: '#32324D', background: 'white' }}
        />
        <input type="color" value={item.color || '#1C1C37'}
          onChange={e => onUpdate({ color: e.target.value })}
          title="文字顏色" className="w-7 h-7 rounded cursor-pointer border-0 p-0 shrink-0"
          style={{ background: 'none' }}
        />
        <RemoveButton onClick={onDelete} />
      </div>
    </div>
  );
}

export function LogoWallForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const items   = (content.items   as LogoItem[]) ?? [];
  const columns = (content.columns as string) ?? '5';
  const bgColor = (content.bgColor as string) ?? 'gray';

  const updateItem = (i: number, patch: Partial<LogoItem>) => {
    const next = [...items]; next[i] = { ...next[i], ...patch }; set('items', next);
  };

  return (
    <div>
      <LayoutToggle label="欄數" value={columns} onChange={v => set('columns', v)}
        options={[
          { value: '3', label: '3 欄', icon: col3Icon },
          { value: '4', label: '4 欄', icon: col4Icon },
          { value: '5', label: '5 欄', icon: col5Icon },
        ]}
      />
      <LayoutToggle label="背景" value={bgColor} onChange={v => set('bgColor', v)}
        options={[
          { value: 'white', label: '白底', icon: <div className="w-6 h-4 rounded border" style={{ background: 'white' }}/> },
          { value: 'gray',  label: '灰底', icon: <div className="w-6 h-4 rounded border" style={{ background: '#F4F4F6' }}/> },
        ]}
      />
      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />
      <Field label="標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="超過 200 國際品牌 經營電商首選" />
      </Field>
      <Field label="副標題">
        <Textarea value={(content.subtitle as string) ?? ''} onChange={v => set('subtitle', v)} rows={2} />
      </Field>
      <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />
      <div className="mb-5">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>品牌 / Logo</p>
        <div className="space-y-2">
          {items.map((item, i) => (
            <LogoItemCard key={i} item={item}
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
