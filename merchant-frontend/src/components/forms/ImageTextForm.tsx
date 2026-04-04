'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Input, Textarea, Field, AddButton, RemoveButton, Divider, type FormProps, type UploadedImage } from './shared';
import { getStrapiMedia } from '@/lib/strapi';
import { uploadImageAction } from '@/actions/upload';

interface Item {
  title: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  imageUrl?: string;
  imageId?: number;
}

function ItemCard({ item, index, onUpdate, onDelete }: {
  item: Item;
  index: number;
  onUpdate: (patch: Partial<Item>) => void;
  onDelete: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const imgSrc = item.imageUrl ? (getStrapiMedia(item.imageUrl) ?? item.imageUrl) : null;

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setUploading(true); setUploadError(null);
    try {
      const formData = new FormData();
      formData.append('files', e.target.files[0]);
      const uploaded = await uploadImageAction(formData);
      onUpdate({ imageId: uploaded[0].id, imageUrl: uploaded[0].url });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '上傳失敗');
    } finally { setUploading(false); e.target.value = ''; }
  };

  return (
    <div className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2" style={{ background: '#F6F6F9', borderBottom: '1px solid #DCDCE4' }}>
        <span className="text-xs font-semibold" style={{ color: '#666687' }}>
          第 {index + 1} 項 — {index % 2 === 0 ? '圖左文右' : '文左圖右'}
        </span>
        <RemoveButton onClick={onDelete} />
      </div>

      {/* Image upload */}
      <div className="px-3 pt-3">
        {imgSrc ? (
          <div className="relative group h-28 rounded-sm overflow-hidden mb-3" style={{ border: '1px solid #DCDCE4' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc} alt="" className="w-full h-full object-cover" />
            <button type="button" onClick={() => onUpdate({ imageId: undefined, imageUrl: undefined })}
              className="absolute top-1.5 right-1.5 p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: 'rgba(208,43,32,0.85)' }}>
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="white" strokeWidth={2.5}>
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
        ) : (
          <label className="flex items-center justify-center gap-1.5 h-14 rounded-sm cursor-pointer text-xs mb-3"
            style={{ border: '2px dashed #DCDCE4', background: uploading ? '#F0F0FF' : '#F6F6F9', color: uploading ? '#4945FF' : '#8E8EA9' }}>
            {uploading ? (
              <>
                <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/>
                </svg>
                上傳中...
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                上傳圖片 / 影片
              </>
            )}
            <input type="file" accept="image/*,video/*" className="sr-only" disabled={uploading} onChange={handleFile} />
          </label>
        )}
        {uploadError && <p className="text-xs mb-2" style={{ color: '#D02B20' }}>{uploadError}</p>}
      </div>

      {/* Fields */}
      <div className="px-3 pb-3 space-y-2">
        <input value={item.title}
          onChange={e => onUpdate({ title: e.target.value })}
          placeholder="標題"
          className="w-full text-sm px-2 py-1.5 rounded-sm outline-none"
          style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
        />
        <textarea value={item.description ?? ''}
          onChange={e => onUpdate({ description: e.target.value })}
          placeholder="說明文字"
          rows={3}
          className="w-full text-sm px-2 py-1.5 rounded-sm outline-none resize-none"
          style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
        />
        <div className="flex gap-2">
          <input value={item.buttonText ?? ''}
            onChange={e => onUpdate({ buttonText: e.target.value })}
            placeholder="按鈕文字（留空不顯示）"
            className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
            style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
          />
          <input value={item.buttonLink ?? ''}
            onChange={e => onUpdate({ buttonLink: e.target.value })}
            placeholder="#link"
            className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
            style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
          />
        </div>
      </div>
    </div>
  );
}

export function ImageTextForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const items = (content.items as Item[]) ?? [];

  const updateItem = (i: number, patch: Partial<Item>) => {
    const next = [...items];
    next[i] = { ...next[i], ...patch };
    set('items', next);
  };

  return (
    <div>
      <Field label="區塊標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="Our Solutions" />
      </Field>
      <Field label="標題徽章" hint="顯示於標題旁的高亮標籤，如「解決方案」">
        <Input value={(content.badge as string) ?? ''} onChange={v => set('badge', v)} placeholder="解決方案" />
      </Field>

      <Divider />

      <div className="mb-3">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>
          圖文項目（自動交替圖左/圖右）
        </p>
        <div className="space-y-3">
          {items.map((item, i) => (
            <ItemCard key={i} item={item} index={i}
              onUpdate={patch => updateItem(i, patch)}
              onDelete={() => set('items', items.filter((_, fi) => fi !== i))}
            />
          ))}
        </div>
        <AddButton
          onClick={() => set('items', [...items, { title: '', description: '', buttonText: '了解更多', buttonLink: '#' }])}
          label="新增項目"
        />
      </div>
    </div>
  );
}
