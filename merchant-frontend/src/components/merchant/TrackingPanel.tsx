'use client';

import type { ReactNode } from 'react';

export interface TrackingConfig {
  facebookPixelId?: string;
  googleAnalyticsId?: string;
  googleTagManagerId?: string;
  lineTagId?: string;
}

interface Props {
  tracking: TrackingConfig;
  onChange: (tracking: TrackingConfig) => void;
}

const inputCls = 'w-full text-sm px-3 py-2 rounded-sm outline-none font-mono';
const inputStyle = { border: '1px solid #DCDCE4', color: '#32324D', background: '#FFFFFF' };
const inputFocus = { border: '1px solid #4945FF', boxShadow: '0 0 0 2px rgba(73,69,255,0.15)' };

function TrackField({
  label,
  icon,
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  icon: ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1.5">
        {icon}
        <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>
          {label}
        </label>
      </div>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={inputCls}
        style={inputStyle}
        onFocus={e => Object.assign(e.currentTarget.style, inputFocus)}
        onBlur={e => Object.assign(e.currentTarget.style, inputStyle)}
      />
      <p className="text-xs mt-1" style={{ color: '#8E8EA9' }}>{hint}</p>
    </div>
  );
}

export function TrackingPanel({ tracking, onChange }: Props) {
  const set = (key: keyof TrackingConfig, value: string) =>
    onChange({ ...tracking, [key]: value || undefined });

  return (
    <>
      <div className="px-4 py-3" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#666687' }}>
          廣告追蹤設定
        </p>
      </div>
      <div className="px-4 py-4 space-y-5">

        <TrackField
          label="Facebook Pixel"
          icon={
            <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="#1877F2">
              <path d="M20 10C20 4.477 15.523 0 10 0S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878V12.89H5.898V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z"/>
            </svg>
          }
          value={tracking.facebookPixelId ?? ''}
          onChange={v => set('facebookPixelId', v)}
          placeholder="123456789012345"
          hint="在 Facebook 廣告管理員 → 事件管理工具 取得"
        />

        <TrackField
          label="Google Analytics (GA4)"
          icon={
            <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none">
              <rect x="1" y="10" width="4" height="9" rx="1" fill="#F9AB00"/>
              <rect x="8" y="5" width="4" height="14" rx="1" fill="#E37400"/>
              <rect x="15" y="1" width="4" height="18" rx="1" fill="#1A73E8"/>
            </svg>
          }
          value={tracking.googleAnalyticsId ?? ''}
          onChange={v => set('googleAnalyticsId', v)}
          placeholder="G-XXXXXXXXXX"
          hint="在 Google Analytics → 管理 → 資料串流 取得"
        />

        <TrackField
          label="Google Tag Manager"
          icon={
            <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none">
              <path d="M10 1L1 10l9 9 9-9-9-9z" fill="#8AB4F8" opacity=".6"/>
              <path d="M10 4.5L4.5 10 10 15.5l2.5-2.5-3-3 3-3L10 4.5z" fill="#4285F4"/>
            </svg>
          }
          value={tracking.googleTagManagerId ?? ''}
          onChange={v => set('googleTagManagerId', v)}
          placeholder="GTM-XXXXXXX"
          hint="在 Google Tag Manager → 工作區 取得容器 ID"
        />

        <TrackField
          label="LINE Tag"
          icon={
            <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="#06C755">
              <path d="M10 1C5.03 1 1 4.58 1 9c0 3.97 3.52 7.3 8.28 7.92.32.07.76.21.87.49.1.25.07.64.03.89l-.14.85c-.04.25-.2 1 .87.54 1.08-.45 5.8-3.41 7.91-5.84C20.12 12.03 19 10.59 19 9c0-4.42-4.03-8-9-8z"/>
            </svg>
          }
          value={tracking.lineTagId ?? ''}
          onChange={v => set('lineTagId', v)}
          placeholder="xxxxxxxxxxxxxxxx"
          hint="在 LINE Ads Platform → 追蹤碼管理 取得"
        />

        <p className="text-xs leading-relaxed p-3 rounded-sm" style={{ background: '#EAF4FF', color: '#0C4A88' }}>
          填入後按「儲存」，追蹤碼會自動注入網站，無需手動修改程式碼。
        </p>
      </div>
    </>
  );
}
