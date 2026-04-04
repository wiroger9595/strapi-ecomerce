'use client';

import type { ReactNode } from 'react';
import { Input, Textarea, Field, AddButton, RemoveButton, Divider, LayoutToggle, ImageUploader, type FormProps } from './shared';

const splitRightIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="4" width="15" height="2.5" rx="1" opacity="0.8"/>
    <rect x="2" y="8.5" width="11" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="2" y="11.5" width="13" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="2" y="17" width="8" height="4" rx="1"/>
    <rect x="22" y="3" width="16" height="20" rx="2" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
    <circle cx="30" cy="10" r="3" opacity="0.3"/>
    <path d="M24 16 l4-4 l3 3 l2-2 l3 3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
  </svg>
);

const splitLeftIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="3" width="16" height="20" rx="2" opacity="0.2" stroke="currentColor" strokeWidth="1" fill="none"/>
    <circle cx="10" cy="10" r="3" opacity="0.3"/>
    <path d="M4 16 l4-4 l3 3 l2-2 l3 3" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
    <rect x="23" y="4" width="15" height="2.5" rx="1" opacity="0.8"/>
    <rect x="23" y="8.5" width="11" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="23" y="11.5" width="13" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="23" y="17" width="8" height="4" rx="1"/>
  </svg>
);

const centeredIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="10" y="3" width="20" height="2.5" rx="1" opacity="0.8"/>
    <rect x="13" y="7.5" width="14" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="13" y="10.5" width="14" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="8" y="15" width="11" height="4" rx="1"/>
    <rect x="21" y="15" width="11" height="4" rx="1" opacity="0.4"/>
  </svg>
);

const alignLeftIcon: ReactNode = (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="18" y2="18"/>
  </svg>
);

const alignCenterIcon: ReactNode = (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>
  </svg>
);

export function HeroForm({ content, onChange, images, onImagesChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const layout = (content.layout as string) ?? 'split-right';
  const btnAlign = (content.buttonAlign as string) ?? 'left';
  const bullets = (content.bullets as string[]) ?? [];

  return (
    <div>
      <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
        options={[
          { value: 'split-right', label: '左文右圖', icon: splitRightIcon },
          { value: 'split-left',  label: '右文左圖', icon: splitLeftIcon },
          { value: 'centered',    label: '置中',     icon: centeredIcon },
        ]}
      />
      {layout !== 'centered' && (
        <LayoutToggle label="按鈕位置" value={btnAlign} onChange={v => set('buttonAlign', v)}
          options={[
            { value: 'left',   label: '靠左', icon: alignLeftIcon },
            { value: 'center', label: '置中', icon: alignCenterIcon },
          ]}
        />
      )}
      <Divider />
      <ImageUploader images={images} onChange={onImagesChange} label="主視覺圖片 / 影片"
        hint="支援圖片（jpg/png/webp）或影片（mp4/webm），顯示於封面右側或下方" multiple={false} acceptVideo />
      <Divider />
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
