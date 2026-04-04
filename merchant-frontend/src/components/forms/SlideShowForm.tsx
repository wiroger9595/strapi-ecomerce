'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { RemoveButton, AddButton, Divider, LayoutToggle, type FormProps } from './shared';
import { getStrapiMedia } from '@/lib/strapi';
import { uploadImageAction } from '@/actions/upload';

interface Slide {
  title?: string;
  description?: string;
  imageUrl?: string;
  imageId?: number;
}

function SlideCard({ slide, index, onUpdate, onDelete }: {
  slide: Slide;
  index: number;
  onUpdate: (patch: Partial<Slide>) => void;
  onDelete: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const imgSrc = slide.imageUrl ? (getStrapiMedia(slide.imageUrl) ?? slide.imageUrl) : null;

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
      <div className="flex items-center justify-between px-3 py-2"
        style={{ background: '#F6F6F9', borderBottom: '1px solid #DCDCE4' }}>
        <span className="text-xs font-semibold" style={{ color: '#666687' }}>第 {index + 1} 張</span>
        <RemoveButton onClick={onDelete} />
      </div>

      {/* Image upload */}
      <div className="px-3 pt-3">
        {imgSrc ? (
          <div className="relative group h-24 rounded-sm overflow-hidden mb-3" style={{ border: '1px solid #DCDCE4' }}>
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

      <div className="px-3 pb-3 space-y-2">
        <input value={slide.title ?? ''}
          onChange={e => onUpdate({ title: e.target.value })}
          placeholder="標題文字"
          className="w-full text-sm px-2 py-1.5 rounded-sm outline-none"
          style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
        />
        <textarea value={slide.description ?? ''}
          onChange={e => onUpdate({ description: e.target.value })}
          placeholder="說明文字"
          rows={2}
          className="w-full text-sm px-2 py-1.5 rounded-sm outline-none resize-none"
          style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
        />
      </div>
    </div>
  );
}

const PosIcon = ({ align }: { align: 'left' | 'center' | 'right' }) => (
  <svg viewBox="0 0 36 24" className="w-9 h-6">
    <rect x="1" y="1" width="34" height="22" rx="2" fill="#E8E8EE" stroke="#C0C0CF" strokeWidth="1"/>
    {align === 'left'   && <><rect x="4" y="6" width="12" height="3" rx="1" fill="#32324D"/><rect x="4" y="11" width="8" height="2" rx="1" fill="#8E8EA9"/></>}
    {align === 'center' && <><rect x="12" y="6" width="12" height="3" rx="1" fill="#32324D"/><rect x="14" y="11" width="8" height="2" rx="1" fill="#8E8EA9"/></>}
    {align === 'right'  && <><rect x="20" y="6" width="12" height="3" rx="1" fill="#32324D"/><rect x="24" y="11" width="8" height="2" rx="1" fill="#8E8EA9"/></>}
  </svg>
);

export function SlideShowForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const slides = (content.slides as Slide[]) ?? [];
  const autoPlay = (content.autoPlay as boolean) ?? true;
  const interval = (content.interval as number) ?? 5;
  const overlayOpacity = (content.overlayOpacity as number) ?? 55;
  const textPosition = (content.textPosition as string) ?? 'left';
  const height = (content.height as number) ?? 520;

  const updateSlide = (i: number, patch: Partial<Slide>) => {
    const next = [...slides];
    next[i] = { ...next[i], ...patch };
    set('slides', next);
  };

  return (
    <div>
      {/* Layout */}
      <LayoutToggle label="文字位置" value={textPosition} onChange={v => set('textPosition', v)}
        options={[
          { value: 'left',   label: '靠左', icon: <PosIcon align="left" />   },
          { value: 'center', label: '置中', icon: <PosIcon align="center" /> },
          { value: 'right',  label: '靠右', icon: <PosIcon align="right" />  },
        ]}
      />

      {/* Height */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>區塊高度</p>
          <span className="text-xs font-mono" style={{ color: '#666' }}>{height}px</span>
        </div>
        <input type="range" min={280} max={900} step={8} value={height}
          onChange={e => set('height', Number(e.target.value))}
          className="w-full" style={{ accentColor: '#4945FF' }} />
        <div className="flex justify-between text-xs mt-0.5" style={{ color: '#8E8EA9' }}>
          <span>280px</span><span>900px</span>
        </div>
      </div>

      {/* Overlay */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>遮罩深度</p>
          <span className="text-xs font-mono" style={{ color: '#666' }}>{overlayOpacity}%</span>
        </div>
        <input type="range" min={0} max={90} step={5} value={overlayOpacity}
          onChange={e => set('overlayOpacity', Number(e.target.value))}
          className="w-full" style={{ accentColor: '#4945FF' }} />
        <div className="flex justify-between text-xs mt-0.5" style={{ color: '#8E8EA9' }}>
          <span>透明</span><span>深色</span>
        </div>
      </div>

      <Divider />

      {/* Auto-play */}
      <div className="mb-4 flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input type="checkbox" checked={autoPlay} onChange={e => set('autoPlay', e.target.checked)}
            className="accent-indigo-600" />
          <span className="text-xs font-medium" style={{ color: '#32324D' }}>自動輪播</span>
        </label>
        {autoPlay && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs" style={{ color: '#8E8EA9' }}>每</span>
            <input type="number" min={2} max={30} value={interval}
              onChange={e => set('interval', Number(e.target.value))}
              className="w-12 text-xs px-1.5 py-1 rounded-sm outline-none text-center"
              style={{ border: '1px solid #DCDCE4', color: '#32324D' }} />
            <span className="text-xs" style={{ color: '#8E8EA9' }}>秒</span>
          </div>
        )}
      </div>

      <Divider />

      {/* Slides */}
      <div className="mb-3">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>
          輪播內容 ({slides.length} 張)
        </p>
        <div className="space-y-3">
          {slides.map((slide, i) => (
            <SlideCard key={i} slide={slide} index={i}
              onUpdate={patch => updateSlide(i, patch)}
              onDelete={() => set('slides', slides.filter((_, fi) => fi !== i))}
            />
          ))}
        </div>
        <AddButton
          onClick={() => set('slides', [...slides, { title: '', description: '', imageUrl: '' }])}
          label="新增一張"
        />
      </div>
    </div>
  );
}
