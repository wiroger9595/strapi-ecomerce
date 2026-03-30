'use client';

import type { ReactNode } from 'react';
import { Input, Textarea, Field, Divider, LayoutToggle, type FormProps } from './shared';

const centeredIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="8" y="4" width="24" height="2.5" rx="1" opacity="0.8"/>
    <rect x="12" y="8.5" width="16" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="10" y="14" width="9" height="5" rx="1.5"/>
    <rect x="21" y="14" width="9" height="5" rx="1.5" opacity="0.4"/>
  </svg>
);

const splitIcon = (
  <svg viewBox="0 0 40 26" className="w-10 h-6.5" fill="currentColor">
    <rect x="2" y="5" width="20" height="2.5" rx="1" opacity="0.8"/>
    <rect x="2" y="9.5" width="16" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="2" y="13" width="18" height="1.5" rx="0.75" opacity="0.5"/>
    <rect x="26" y="8" width="12" height="4" rx="1.5"/>
    <rect x="26" y="14" width="12" height="4" rx="1.5" opacity="0.4"/>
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

const alignRightIcon: ReactNode = (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="6" y1="18" x2="21" y2="18"/>
  </svg>
);

export function CTAForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const layout = (content.layout as string) ?? 'centered';
  const btnAlign = (content.buttonAlign as string) ?? 'center';

  return (
    <div>
      <LayoutToggle label="版型" value={layout} onChange={v => set('layout', v)}
        options={[
          { value: 'centered', label: '置中',    icon: centeredIcon },
          { value: 'split',    label: '左右分割', icon: splitIcon },
        ]}
      />
      {layout === 'centered' && (
        <LayoutToggle label="按鈕位置" value={btnAlign} onChange={v => set('buttonAlign', v)}
          options={[
            { value: 'left',   label: '靠左', icon: alignLeftIcon },
            { value: 'center', label: '置中', icon: alignCenterIcon },
            { value: 'right',  label: '靠右', icon: alignRightIcon },
          ]}
        />
      )}
      <Divider />
      <Field label="標題">
        <Input value={(content.title as string) ?? ''} onChange={v => set('title', v)} placeholder="準備好開始了嗎？" />
      </Field>
      <Field label="說明">
        <Textarea value={(content.description as string) ?? ''} onChange={v => set('description', v)} rows={2} />
      </Field>
      <Field label="主按鈕文字">
        <Input value={(content.primaryButtonText as string) ?? ''} onChange={v => set('primaryButtonText', v)} placeholder="立即聯絡" />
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
