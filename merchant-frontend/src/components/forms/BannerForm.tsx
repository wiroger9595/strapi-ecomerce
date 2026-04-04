'use client';

import { getStrapiMedia } from '@/lib/strapi';
import { Input, Textarea, Field, Divider, LayoutToggle, ImageUploader, type FormProps, type UploadedImage } from './shared';

const overlayIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="2" width="36" height="22" rx="1.5" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
    <rect x="2" y="2" width="36" height="22" rx="1.5" opacity="0.15"/>
    <rect x="10" y="8" width="20" height="2.5" rx="1" opacity="0.8"/>
    <rect x="13" y="12" width="14" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="15" y="16" width="10" height="4" rx="1.5"/>
  </svg>
);

const sideRightIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="4" width="18" height="2.5" rx="1" opacity="0.8"/>
    <rect x="2" y="8.5" width="14" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="2" y="13" width="10" height="4" rx="1.5"/>
    <rect x="22" y="2" width="16" height="22" rx="1.5" opacity="0.25"/>
  </svg>
);

const sideLeftIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="2" width="16" height="22" rx="1.5" opacity="0.25"/>
    <rect x="22" y="4" width="16" height="2.5" rx="1" opacity="0.8"/>
    <rect x="22" y="8.5" width="12" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="22" y="13" width="10" height="4" rx="1.5"/>
  </svg>
);

const imageOnlyIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="4" width="36" height="18" rx="1.5" opacity="0.25"/>
    <path d="M8 18 L14 10 L20 15 L26 8 L34 18 Z" opacity="0.4"/>
    <circle cx="30" cy="10" r="2.5" opacity="0.4"/>
  </svg>
);

export function BannerForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const layout = (content.layout as string) ?? 'overlay';
  const imgUrl = content.imageUrl as string | undefined;
  const imgId  = content.imageId  as number | undefined;
  const currentImage: UploadedImage | undefined = imgId && imgUrl ? { id: imgId, url: imgUrl } : undefined;

  const setImage = (img: UploadedImage) => onChange({ ...content, imageId: img.id, imageUrl: img.url });
  const clearImage = () => { const next = { ...content }; delete next.imageId; delete next.imageUrl; onChange(next); };

  return (
    <div>
      <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
        options={[
          { value: 'overlay',    label: '圖文疊加', icon: overlayIcon },
          { value: 'side-right', label: '圖在右側', icon: sideRightIcon },
          { value: 'side-left',  label: '圖在左側', icon: sideLeftIcon },
          { value: 'image-only', label: '純圖片',   icon: imageOnlyIcon },
        ]}
      />
      <Divider />

      <div className="mb-5">
        <label className="block text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>
          廣告圖片
        </label>
        {currentImage ? (
          <div className="relative group rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getStrapiMedia(currentImage.url) ?? currentImage.url} alt=""
              className="w-full object-cover" style={{ maxHeight: '160px' }} />
            <button type="button" onClick={clearImage}
              className="absolute top-2 right-2 p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: 'rgba(208,43,32,0.85)' }}>
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="white" strokeWidth={2.5}>
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
        ) : (
          <ImageUploader images={[]} onChange={imgs => { if (imgs[0]) setImage(imgs[0]); }} label="" multiple={false} acceptVideo />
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
