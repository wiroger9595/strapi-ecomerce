'use client';

import { Input, Textarea, Field, Divider, ImageUploader, type FormProps } from './shared';

const CARD_BG_OPTIONS = [
  { value: 'mint',   label: '薄荷綠' },
  { value: 'blue',   label: '淡藍' },
  { value: 'purple', label: '淡紫' },
  { value: 'peach',  label: '暖橙' },
  { value: 'gray',   label: '淺灰' },
];

export function HeroVideoForm({ content, onChange, images, onImagesChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });

  return (
    <div>
      <ImageUploader
        images={images}
        onChange={onImagesChange}
        label="影片 / 圖片（顯示於右側卡片）"
        hint="支援圖片（jpg/png/webp）或影片（mp4/webm）"
        multiple={false}
        acceptVideo
      />
      <Divider />
      <Field label="徽章標籤（pill 標籤，可含 emoji）">
        <Input
          value={(content.badge as string) ?? ''}
          onChange={v => set('badge', v)}
          placeholder="🎯 電商代運營專家"
        />
      </Field>
      <Field label="標題">
        <Textarea
          value={(content.title as string) ?? ''}
          onChange={v => set('title', v)}
          placeholder="讓您的品牌&#10;穩健拓展電商版圖"
          rows={2}
        />
      </Field>
      <Field label="說明文字（支援 **粗體** 語法）">
        <Textarea
          value={(content.description as string) ?? ''}
          onChange={v => set('description', v)}
          placeholder="專業團隊為您代運營各大電商平台，協助品牌**增加銷售通路**、**節省人力資源**，讓您專注於產品發展。"
          rows={3}
        />
      </Field>
      <Field label="主按鈕文字">
        <Input value={(content.primaryButtonText as string) ?? ''} onChange={v => set('primaryButtonText', v)} placeholder="立即啟動您的電商成長計畫" />
      </Field>
      <Field label="主按鈕連結">
        <Input value={(content.primaryButtonLink as string) ?? ''} onChange={v => set('primaryButtonLink', v)} placeholder="#contact" />
      </Field>
      <Field label="次按鈕文字">
        <Input value={(content.secondaryButtonText as string) ?? ''} onChange={v => set('secondaryButtonText', v)} placeholder="了解完整服務" />
      </Field>
      <Field label="次按鈕連結">
        <Input value={(content.secondaryButtonLink as string) ?? ''} onChange={v => set('secondaryButtonLink', v)} placeholder="#features" />
      </Field>
      <Divider />
      <Field label="卡片標題（卡片底部文字，選填）">
        <Input value={(content.cardCaption as string) ?? ''} onChange={v => set('cardCaption', v)} placeholder="客戶成功案例分享" />
      </Field>
      <Field label="卡片副標題（選填）">
        <Input value={(content.cardSubCaption as string) ?? ''} onChange={v => set('cardSubCaption', v)} placeholder="數據驅動，全流程代運營，效益最大化" />
      </Field>
      <Field label="卡片背景色">
        <div className="flex flex-wrap gap-2 mt-1">
          {CARD_BG_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => set('cardBg', opt.value)}
              className="px-3 py-1.5 text-xs rounded-full border transition-all"
              style={{
                borderColor: content.cardBg === opt.value ? '#4945FF' : '#DCDCE4',
                background: content.cardBg === opt.value ? '#EAE9FF' : 'white',
                color: content.cardBg === opt.value ? '#4945FF' : '#32324D',
                fontWeight: content.cardBg === opt.value ? 600 : 400,
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </Field>
    </div>
  );
}
