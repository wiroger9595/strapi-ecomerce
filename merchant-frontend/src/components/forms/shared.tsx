'use client';

import { useState } from 'react';
import type { ReactNode, ChangeEvent } from 'react';
import { getStrapiMedia } from '@/lib/strapi';
import { uploadImageAction } from '@/actions/upload';

/* ── Types ── */
export type UploadedImage = { id: number; url: string };

export interface FormProps {
  content: Record<string, unknown>;
  onChange: (content: Record<string, unknown>) => void;
  images: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
}

/* ── Primitives ── */
const inputCls = 'w-full px-3 py-2 text-sm rounded-sm outline-none transition-colors';
const inputStyle = { border: '1px solid #DCDCE4', color: '#32324D', background: '#FFFFFF' };
const inputFocusStyle = { border: '1px solid #4945FF', boxShadow: '0 0 0 2px rgba(73,69,255,0.15)' };

export function Input({ value, onChange, placeholder, type = 'text' }: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} className={inputCls} style={inputStyle}
      onFocus={e => Object.assign(e.currentTarget.style, inputFocusStyle)}
      onBlur={e => Object.assign(e.currentTarget.style, inputStyle)} />
  );
}

export function Textarea({ value, onChange, placeholder, rows = 3 }: {
  value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <textarea value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} rows={rows}
      className={`${inputCls} resize-none`} style={inputStyle}
      onFocus={e => Object.assign(e.currentTarget.style, inputFocusStyle)}
      onBlur={e => Object.assign(e.currentTarget.style, inputStyle)} />
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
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

export function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick}
      className="flex items-center gap-1.5 text-xs font-medium mt-3 px-3 py-1.5 rounded-sm"
      style={{ color: '#4945FF', border: '1px solid #C0BFFF', background: '#F0F0FF' }}>
      <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M12 5v14M5 12h14"/>
      </svg>
      {label}
    </button>
  );
}

export function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="p-1.5 rounded-sm shrink-0" title="刪除"
      style={{ color: '#D02B20', border: '1px solid #F5C0BE', background: '#FFF0F0' }}>
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M18 6L6 18M6 6l12 12"/>
      </svg>
    </button>
  );
}

export function Divider() {
  return <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />;
}

/* ── Layout Toggle ── */
export interface LayoutOption {
  value: string;
  label: string;
  icon: ReactNode;
}

export function LayoutToggle({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: LayoutOption[];
}) {
  return (
    <div className="mb-5">
      <label className="block text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>
        {label}
      </label>
      <div className="flex gap-2">
        {options.map(opt => {
          const active = value === opt.value;
          return (
            <button key={opt.value} type="button" onClick={() => onChange(opt.value)}
              className="flex-1 flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-sm border text-xs font-medium transition-all"
              style={{
                background: active ? '#EAE9FF' : 'white',
                borderColor: active ? '#4945FF' : '#DCDCE4',
                color: active ? '#4945FF' : '#666687',
              }}>
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Media helpers ── */
export function isVideo(url: string | null | undefined): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov|m4v)(\?|$)/i.test(url);
}

/* ── Image/Video Uploader ── */
export function ImageUploader({ images, onChange, label, hint, multiple = true, acceptVideo = false }: {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  label: string;
  hint?: string;
  multiple?: boolean;
  acceptVideo?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const accept = acceptVideo ? 'image/*,video/*' : 'image/*';

  const handleFiles = async (files: FileList) => {
    if (!files.length) return;
    setUploading(true); setError(null);
    try {
      const formData = new FormData();
      for (const file of files) formData.append('files', file);
      const uploaded = await uploadImageAction(formData);
      onChange(multiple ? [...images, ...uploaded] : uploaded.slice(0, 1));
    } catch (e) {
      setError(e instanceof Error ? e.message : '上傳失敗');
    } finally { setUploading(false); }
  };

  const remove = (i: number) => onChange(images.filter((_, idx) => idx !== i));

  return (
    <div className="mb-5">
      {label && (
        <label className="block text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>
          {label}
        </label>
      )}
      {hint && <p className="text-xs mb-2" style={{ color: '#8E8EA9' }}>{hint}</p>}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {images.map((img, i) => {
            const src = getStrapiMedia(img.url) ?? img.url;
            const video = isVideo(img.url);
            return (
              <div key={i} className="relative group w-16 h-16 rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
                {video ? (
                  <div className="w-full h-full flex items-center justify-center" style={{ background: '#1C1C37' }}>
                    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="white" strokeWidth={1.5}>
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt="" className="w-full h-full object-cover" />
                )}
                <button type="button" onClick={() => remove(i)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: 'rgba(208,43,32,0.85)' }}>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="white" strokeWidth={2.5}>
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      )}
      {(multiple || images.length === 0) && (
        <label className="flex items-center justify-center gap-2 w-full py-3 rounded-sm cursor-pointer"
          style={{ border: '2px dashed #DCDCE4', background: uploading ? '#F6F6F9' : 'white', color: uploading ? '#4945FF' : '#8E8EA9' }}>
          {uploading ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"/>
              </svg>
              <span className="text-xs">上傳中...</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <span className="text-xs">{acceptVideo ? '點擊上傳圖片或影片' : '點擊上傳圖片'}</span>
            </>
          )}
          <input type="file" accept={accept} multiple={multiple} className="sr-only" disabled={uploading}
            onChange={(e: ChangeEvent<HTMLInputElement>) => { if (e.target.files) handleFiles(e.target.files); e.target.value = ''; }} />
        </label>
      )}
      {error && <p className="text-xs mt-1.5" style={{ color: '#D02B20' }}>{error}</p>}
    </div>
  );
}

/* ── Per-item image card (Features / ProductGrid) ── */
export function ProductItemCard({ item, onUpdate, onDelete }: {
  item: { title: string; description?: string; imageId?: number; imageUrl?: string };
  onUpdate: (patch: { title?: string; description?: string; imageId?: number; imageUrl?: string }) => void;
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
      {imgSrc ? (
        <div className="relative group h-28 overflow-hidden" style={{ borderBottom: '1px solid #DCDCE4' }}>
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
        <label className="flex items-center justify-center gap-1.5 h-14 cursor-pointer text-xs"
          style={{ borderBottom: '1px solid #DCDCE4', background: uploading ? '#F0F0FF' : '#F6F6F9', color: uploading ? '#4945FF' : '#8E8EA9' }}>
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
              上傳圖片
            </>
          )}
          <input type="file" accept="image/*,video/*" className="sr-only" disabled={uploading} onChange={handleFile} />
        </label>
      )}
      {uploadError && <p className="text-xs px-3 py-1" style={{ color: '#D02B20', background: '#FFF0F0' }}>{uploadError}</p>}
      <div className="flex items-center gap-2 px-3 py-2" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
        <input type="text" value={item.title} onChange={e => onUpdate({ title: e.target.value })}
          placeholder="標題" className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
          style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }} />
        <RemoveButton onClick={onDelete} />
      </div>
      <div className="px-3 py-2">
        <Textarea value={item.description ?? ''} rows={2}
          onChange={v => onUpdate({ description: v })} placeholder="描述文字" />
      </div>
    </div>
  );
}
