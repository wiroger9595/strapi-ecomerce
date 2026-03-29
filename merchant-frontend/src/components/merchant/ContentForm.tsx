'use client';

import { useState } from 'react';
import type { MaterialCategory } from '@/lib/strapi';
import { getStrapiMedia } from '@/lib/strapi';
import { uploadImageAction } from '@/actions/upload';

export type UploadedImage = { id: number; url: string };

interface Props {
  category: MaterialCategory;
  content: Record<string, unknown>;
  onChange: (content: Record<string, unknown>) => void;
  images: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
}

/* ── Primitives ── */
const inputCls = 'w-full px-3 py-2 text-sm rounded-sm outline-none transition-colors';
const inputStyle = { border: '1px solid #DCDCE4', color: '#32324D', background: '#FFFFFF' };
const inputFocusStyle = { border: '1px solid #4945FF', boxShadow: '0 0 0 2px rgba(73,69,255,0.15)' };

function Input({ value, onChange, placeholder, type = 'text' }: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)}
      placeholder={placeholder} className={inputCls} style={inputStyle}
      onFocus={e => Object.assign(e.currentTarget.style, inputFocusStyle)}
      onBlur={e => Object.assign(e.currentTarget.style, inputStyle)} />
  );
}

function Textarea({ value, onChange, placeholder, rows = 3 }: {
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

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="p-1.5 rounded-sm shrink-0" title="刪除"
      style={{ color: '#D02B20', border: '1px solid #F5C0BE', background: '#FFF0F0' }}>
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M18 6L6 18M6 6l12 12"/>
      </svg>
    </button>
  );
}

/* ── Image Uploader ── */
function ImageUploader({
  images,
  onChange,
  label,
  hint,
  multiple = true,
}: {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  label: string;
  hint?: string;
  multiple?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList) => {
    if (!files.length) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      for (const file of files) {
        formData.append('files', file);
      }
      const uploaded = await uploadImageAction(formData);
      onChange(multiple ? [...images, ...uploaded] : uploaded.slice(0, 1));
    } catch (e) {
      setError(e instanceof Error ? e.message : '上傳失敗');
    } finally {
      setUploading(false);
    }
  };

  const remove = (index: number) => onChange(images.filter((_, i) => i !== index));

  return (
    <div className="mb-5">
      <label className="block text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>
        {label}
      </label>
      {hint && <p className="text-xs mb-2" style={{ color: '#8E8EA9' }}>{hint}</p>}

      {/* Thumbnails */}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-2">
          {images.map((img, i) => (
            <div key={i} className="relative group w-16 h-16 rounded-sm overflow-hidden"
              style={{ border: '1px solid #DCDCE4' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getStrapiMedia(img.url) ?? img.url}
                alt=""
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => remove(i)}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(208,43,32,0.85)' }}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="white" strokeWidth={2.5}>
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload area */}
      {(multiple || images.length === 0) && (
        <label
          className="flex items-center justify-center gap-2 w-full py-3 rounded-sm cursor-pointer"
          style={{
            border: '2px dashed #DCDCE4',
            background: uploading ? '#F6F6F9' : 'white',
            color: uploading ? '#4945FF' : '#8E8EA9',
          }}
        >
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
              <span className="text-xs">點擊上傳圖片</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            multiple={multiple}
            className="sr-only"
            disabled={uploading}
            onChange={e => { if (e.target.files) handleFiles(e.target.files); e.target.value = ''; }}
          />
        </label>
      )}

      {error && (
        <p className="text-xs mt-1.5" style={{ color: '#D02B20' }}>{error}</p>
      )}
    </div>
  );
}

/* ── Visual layout toggle ── */
interface LayoutOption {
  value: string;
  label: string;
  icon: React.ReactNode;
}

function LayoutToggle({ label, value, onChange, options }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: LayoutOption[];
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

/* ── Layout icons ── */
const HeroIcons = {
  splitRight: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="2" y="4" width="15" height="2.5" rx="1" opacity="0.8"/>
      <rect x="2" y="8.5" width="11" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="2" y="11.5" width="13" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="2" y="17" width="8" height="4" rx="1"/>
      <rect x="22" y="3" width="16" height="20" rx="2" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
      <circle cx="30" cy="10" r="3" opacity="0.3"/>
      <path d="M24 16 l4-4 l3 3 l2-2 l3 3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
    </svg>
  ),
  splitLeft: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="2" y="3" width="16" height="20" rx="2" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
      <circle cx="10" cy="10" r="3" opacity="0.3"/>
      <path d="M4 16 l4-4 l3 3 l2-2 l3 3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
      <rect x="23" y="4" width="15" height="2.5" rx="1" opacity="0.8"/>
      <rect x="23" y="8.5" width="11" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="23" y="11.5" width="13" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="23" y="17" width="8" height="4" rx="1"/>
    </svg>
  ),
  centered: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="10" y="3" width="20" height="2.5" rx="1" opacity="0.8"/>
      <rect x="13" y="7.5" width="14" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="13" y="10.5" width="14" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="8" y="15" width="11" height="4" rx="1"/>
      <rect x="21" y="15" width="11" height="4" rx="1" opacity="0.4"/>
    </svg>
  ),
};

const AlignIcons = {
  left: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="18" y2="18"/>
    </svg>
  ),
  center: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>
    </svg>
  ),
  right: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="6" y1="18" x2="21" y2="18"/>
    </svg>
  ),
};

const FeaturesIcons = {
  grid2: (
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
  ),
  grid3: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      {[0,1,2].map(i => (
        <g key={i}>
          <rect x={2 + i*13} y="2" width="11" height="22" rx="1" opacity="0.2" stroke="currentColor" strokeWidth="0.8" fill="none"/>
          <rect x={3 + i*13} y="4" width="9" height="5" rx="0.8" opacity="0.3"/>
          <rect x={3 + i*13} y="11" width="7" height="1.2" rx="0.6" opacity="0.5"/>
          <rect x={3 + i*13} y="14" width="6" height="1.2" rx="0.6" opacity="0.4"/>
        </g>
      ))}
    </svg>
  ),
  list: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      {[0,1,2].map(i => (
        <g key={i}>
          <circle cx="6" cy={7 + i*7} r="2.5" opacity="0.4"/>
          <rect x="12" y={5.5 + i*7} width="14" height="1.5" rx="0.75" opacity="0.8"/>
          <rect x="12" y={8.5 + i*7} width="20" height="1" rx="0.5" opacity="0.4"/>
        </g>
      ))}
    </svg>
  ),
};

const CTAIcons = {
  centered: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="8" y="4" width="24" height="2.5" rx="1" opacity="0.8"/>
      <rect x="12" y="8.5" width="16" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="10" y="14" width="9" height="5" rx="1.5"/>
      <rect x="21" y="14" width="9" height="5" rx="1.5" opacity="0.4"/>
    </svg>
  ),
  split: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="2" y="5" width="20" height="2.5" rx="1" opacity="0.8"/>
      <rect x="2" y="9.5" width="16" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="2" y="13" width="18" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="26" y="8" width="12" height="4" rx="1.5"/>
      <rect x="26" y="14" width="12" height="4" rx="1.5" opacity="0.4"/>
    </svg>
  ),
};

const BannerIcons = {
  overlay: (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="2" y="2" width="36" height="22" rx="1.5" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
      <rect x="2" y="2" width="36" height="22" rx="1.5" opacity="0.15"/>
      <rect x="10" y="8" width="20" height="2.5" rx="1" opacity="0.8"/>
      <rect x="13" y="12" width="14" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="15" y="16" width="10" height="4" rx="1.5"/>
    </svg>
  ),
  'side-right': (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="2" y="4" width="18" height="2.5" rx="1" opacity="0.8"/>
      <rect x="2" y="8.5" width="14" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="2" y="13" width="10" height="4" rx="1.5"/>
      <rect x="22" y="2" width="16" height="22" rx="1.5" opacity="0.25"/>
    </svg>
  ),
  'side-left': (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="2" y="2" width="16" height="22" rx="1.5" opacity="0.25"/>
      <rect x="22" y="4" width="16" height="2.5" rx="1" opacity="0.8"/>
      <rect x="22" y="8.5" width="12" height="1.5" rx="0.75" opacity="0.5"/>
      <rect x="22" y="13" width="10" height="4" rx="1.5"/>
    </svg>
  ),
  'image-only': (
    <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
      <rect x="2" y="4" width="36" height="18" rx="1.5" opacity="0.25"/>
      <path d="M8 18 L14 10 L20 15 L26 8 L34 18 Z" opacity="0.4"/>
      <circle cx="30" cy="10" r="2.5" opacity="0.4"/>
    </svg>
  ),
};

/* ── Per-item image card for Features / ProductGrid ── */
function ProductItemCard({
  item,
  onUpdate,
  onDelete,
}: {
  item: { title: string; description?: string; imageId?: number; imageUrl?: string };
  onUpdate: (patch: { title?: string; description?: string; imageId?: number; imageUrl?: string }) => void;
  onDelete: () => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const imgSrc = item.imageUrl ? (getStrapiMedia(item.imageUrl) ?? item.imageUrl) : null;

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setUploading(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append('files', e.target.files[0]);
      const uploaded = await uploadImageAction(formData);
      onUpdate({ imageId: uploaded[0].id, imageUrl: uploaded[0].url });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : '上傳失敗');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
      {imgSrc ? (
        <div className="relative group h-28 overflow-hidden" style={{ borderBottom: '1px solid #DCDCE4' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onUpdate({ imageId: undefined, imageUrl: undefined })}
            className="absolute top-1.5 right-1.5 p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: 'rgba(208,43,32,0.85)' }}
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="white" strokeWidth={2.5}>
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      ) : (
        <label
          className="flex items-center justify-center gap-1.5 h-14 cursor-pointer text-xs"
          style={{
            borderBottom: '1px solid #DCDCE4',
            background: uploading ? '#F0F0FF' : '#F6F6F9',
            color: uploading ? '#4945FF' : '#8E8EA9',
          }}
        >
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
          <input type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={handleFile} />
        </label>
      )}
      {uploadError && (
        <p className="text-xs px-3 py-1" style={{ color: '#D02B20', background: '#FFF0F0' }}>{uploadError}</p>
      )}
      <div className="flex items-center gap-2 px-3 py-2" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
        <input
          type="text"
          value={item.title}
          onChange={e => onUpdate({ title: e.target.value })}
          placeholder="標題"
          className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
          style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
        />
        <RemoveButton onClick={onDelete} />
      </div>
      <div className="px-3 py-2">
        <Textarea
          value={item.description ?? ''}
          rows={2}
          onChange={v => onUpdate({ description: v })}
          placeholder="描述文字"
        />
      </div>
    </div>
  );
}

/* ── Category forms ── */

export function ContentForm({ category, content, onChange, images, onImagesChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });

  if (category === 'Hero') {
    const layout = (content.layout as string) ?? 'split-right';
    const btnAlign = (content.buttonAlign as string) ?? 'left';
    type Bullet = string;
    const bullets = (content.bullets as Bullet[]) ?? [];

    return (
      <div>
        <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
          options={[
            { value: 'split-right', label: '左文右圖', icon: HeroIcons.splitRight },
            { value: 'split-left', label: '右文左圖', icon: HeroIcons.splitLeft },
            { value: 'centered',   label: '置中',     icon: HeroIcons.centered },
          ]}
        />
        {layout !== 'centered' && (
          <LayoutToggle label="按鈕位置" value={btnAlign} onChange={v => set('buttonAlign', v)}
            options={[
              { value: 'left',   label: '靠左', icon: AlignIcons.left },
              { value: 'center', label: '置中', icon: AlignIcons.center },
            ]}
          />
        )}
        <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />

        <ImageUploader
          images={images}
          onChange={onImagesChange}
          label="主視覺圖片"
          hint="建議尺寸 800×600，顯示於封面右側或下方"
          multiple={false}
        />

        <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />

        <Field label="標題">
          <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="歡迎來到我們的網站" />
        </Field>
        <Field label="副標題（小字）">
          <Input value={(content.subtitle as string) ?? ''} onChange={v => set('subtitle', v)} placeholder="24H在線 · 簡易操作 · 即時報表" />
        </Field>
        <Field label="說明文字">
          <Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} placeholder="品牌或服務的簡短介紹" rows={3} />
        </Field>
        <div className="mb-5">
          <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>條列重點（✓ 清單）</p>
          <div className="space-y-2">
            {bullets.map((b, i) => (
              <div key={i} className="flex gap-2 items-center">
                <span className="text-xs font-bold shrink-0" style={{ color: '#4945FF' }}>✓</span>
                <input type="text" value={b}
                  onChange={e => { const u = [...bullets]; u[i] = e.target.value; set('bullets', u); }}
                  placeholder="條列內容"
                  className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D', background: 'white' }}
                />
                <RemoveButton onClick={() => set('bullets', bullets.filter((_, fi) => fi !== i))} />
              </div>
            ))}
          </div>
          <AddButton onClick={() => set('bullets', [...bullets, ''])} label="新增條列" />
        </div>
        <Field label="主按鈕文字">
          <Input value={(content.primaryButtonText as string) ?? ''} onChange={v => set('primaryButtonText', v)} placeholder="立即了解" />
        </Field>
        <Field label="主按鈕連結">
          <Input value={(content.primaryButtonLink as string) ?? ''} onChange={v => set('primaryButtonLink', v)} placeholder="#contact" />
        </Field>
        <Field label="次按鈕文字">
          <Input value={(content.secondaryButtonText as string) ?? ''} onChange={v => set('secondaryButtonText', v)} placeholder="了解更多" />
        </Field>
        <Field label="次按鈕連結">
          <Input value={(content.secondaryButtonLink as string) ?? ''} onChange={v => set('secondaryButtonLink', v)} placeholder="#features" />
        </Field>
      </div>
    );
  }

  if (category === 'Features' || category === 'ProductGrid') {
    type Item = { title: string; description?: string; imageId?: number; imageUrl?: string };
    const items = (content.items as Item[]) ?? [];
    const layout = (content.layout as string) ?? 'grid-2';

    const updateItem = (i: number, patch: Partial<Item>) => {
      const next = [...items];
      next[i] = { ...next[i], ...patch };
      set('items', next);
    };

    const deleteItem = (i: number) => {
      set('items', items.filter((_, fi) => fi !== i));
    };

    return (
      <div>
        <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
          options={[
            { value: 'grid-2', label: '2欄卡片', icon: FeaturesIcons.grid2 },
            { value: 'grid-3', label: '3欄卡片', icon: FeaturesIcons.grid3 },
            { value: 'list',   label: '條列式',  icon: FeaturesIcons.list },
          ]}
        />
        <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />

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
                onDelete={() => deleteItem(i)}
              />
            ))}
          </div>
          <AddButton onClick={() => set('items', [...items, { title: '', description: '' }])} label="新增項目" />
        </div>
      </div>
    );
  }

  if (category === 'Gallery') {
    type Stat = { label: string; value: string };
    const stats = (content.stats as Stat[]) ?? [];
    return (
      <div>
        <ImageUploader
          images={images}
          onChange={onImagesChange}
          label="藝廊圖片"
          hint="可上傳多張，依序排列顯示"
          multiple
        />
        <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />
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

  if (category === 'Testimonials') {
    type Item = { number: string; unit?: string; label: string; description?: string };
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

  if (category === 'CTA') {
    const layout = (content.layout as string) ?? 'centered';
    const btnAlign = (content.buttonAlign as string) ?? 'center';

    return (
      <div>
        <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
          options={[
            { value: 'centered', label: '置中',   icon: CTAIcons.centered },
            { value: 'split',    label: '左右分割', icon: CTAIcons.split },
          ]}
        />
        {layout === 'centered' && (
          <LayoutToggle label="按鈕位置" value={btnAlign} onChange={v => set('buttonAlign', v)}
            options={[
              { value: 'left',   label: '靠左', icon: AlignIcons.left },
              { value: 'center', label: '置中', icon: AlignIcons.center },
              { value: 'right',  label: '靠右', icon: AlignIcons.right },
            ]}
          />
        )}
        <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />
        <Field label="標題"><Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="準備好開始了嗎？" /></Field>
        <Field label="說明"><Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} /></Field>
        <Field label="主按鈕文字"><Input value={(content.primaryButtonText as string) ?? ''} onChange={v => set('primaryButtonText', v)} placeholder="立即聯絡" /></Field>
        <Field label="主按鈕連結"><Input value={(content.primaryButtonLink as string) ?? ''} onChange={v => set('primaryButtonLink', v)} placeholder="#contact" /></Field>
        <Field label="次按鈕文字"><Input value={(content.secondaryButtonText as string) ?? ''} onChange={v => set('secondaryButtonText', v)} placeholder="了解更多" /></Field>
        <Field label="次按鈕連結"><Input value={(content.secondaryButtonLink as string) ?? ''} onChange={v => set('secondaryButtonLink', v)} placeholder="#features" /></Field>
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
        <Field label="Line ID"><Input value={(content.lineId as string) ?? ''} onChange={v => set('lineId', v)} /></Field>
      </div>
    );
  }

  if (category === 'Footer') {
    type Link = { platform: string; url: string };
    const links = (content.socialLinks as Link[]) ?? [];
    const platforms = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn', 'YouTube', 'Line', 'TikTok'];
    return (
      <div>
        <ImageUploader
          images={images}
          onChange={onImagesChange}
          label="Logo 圖片"
          hint="顯示於頁尾左上角"
          multiple={false}
        />
        <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />
        <Field label="版權文字" hint="留空則自動產生">
          <Input value={(content.copyright as string) ?? ''} onChange={v => set('copyright', v)} placeholder={`© ${new Date().getFullYear()} 品牌名稱`} />
        </Field>
        <div className="mb-5">
          <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>社群連結</p>
          <div className="space-y-2">
            {links.map((link, i) => (
              <div key={i} className="flex gap-2 items-center">
                <select value={link.platform}
                  onChange={e => { const u = [...links]; u[i] = { ...u[i], platform: e.target.value }; set('socialLinks', u); }}
                  className="text-sm px-2 py-2 rounded-sm outline-none shrink-0"
                  style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '110px' }}>
                  {platforms.map(p => <option key={p}>{p}</option>)}
                </select>
                <input type="url" value={link.url}
                  onChange={e => { const u = [...links]; u[i] = { ...u[i], url: e.target.value }; set('socialLinks', u); }}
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

  if (category === 'Banner') {
    const layout = (content.layout as string) ?? 'overlay';
    const imgUrl = (content.imageUrl as string | undefined);
    const imgId  = (content.imageId  as number | undefined);
    const currentImage: UploadedImage | undefined =
      imgId && imgUrl ? { id: imgId, url: imgUrl } : undefined;

    const setImage = (img: UploadedImage) => onChange({ ...content, imageId: img.id, imageUrl: img.url });
    const clearImage = () => { const next = { ...content }; delete next.imageId; delete next.imageUrl; onChange(next); };

    return (
      <div>
        <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
          options={[
            { value: 'overlay',    label: '圖文疊加', icon: BannerIcons.overlay },
            { value: 'side-right', label: '圖在右側', icon: BannerIcons['side-right'] },
            { value: 'side-left',  label: '圖在左側', icon: BannerIcons['side-left'] },
            { value: 'image-only', label: '純圖片',   icon: BannerIcons['image-only'] },
          ]}
        />
        <div style={{ borderTop: '1px solid #DCDCE4', marginBottom: '20px' }} />

        <div className="mb-5">
          <label className="block text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>
            廣告圖片
          </label>
          {currentImage ? (
            <div className="relative group rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getStrapiMedia(currentImage.url) ?? currentImage.url}
                alt=""
                className="w-full object-cover"
                style={{ maxHeight: '160px' }}
              />
              <button
                type="button"
                onClick={clearImage}
                className="absolute top-2 right-2 p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(208,43,32,0.85)' }}
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="white" strokeWidth={2.5}>
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
          ) : (
            <ImageUploader images={[]} onChange={imgs => { if (imgs[0]) setImage(imgs[0]); }} label="" multiple={false} />
          )}
        </div>

        {layout !== 'image-only' && (
          <>
            <Field label="標題">
              <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="限時優惠！" />
            </Field>
            <Field label="副標題">
              <Textarea value={(content.subtitle as string) ?? ''} onChange={v => set('subtitle', v)} rows={2} placeholder="活動說明文字" />
            </Field>
            <Field label="按鈕文字">
              <Input value={(content.buttonText as string) ?? ''} onChange={v => set('buttonText', v)} placeholder="立即搶購" />
            </Field>
            <Field label="按鈕連結">
              <Input value={(content.buttonLink as string) ?? ''} onChange={v => set('buttonLink', v)} placeholder="https://..." />
            </Field>
          </>
        )}

        {layout === 'image-only' && (
          <Field label="點擊連結（選填）">
            <Input value={(content.link as string) ?? ''} onChange={v => set('link', v)} placeholder="https://..." />
          </Field>
        )}
      </div>
    );
  }

  return <p className="text-sm" style={{ color: '#8E8EA9' }}>此區塊類型無可編輯欄位</p>;
}
