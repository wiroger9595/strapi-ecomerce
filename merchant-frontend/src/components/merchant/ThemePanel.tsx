'use client';

import type { ThemeConfig } from '@/lib/strapi';

interface Props {
  theme: ThemeConfig;
  onChange: (theme: ThemeConfig) => void;
}

const fontOptions = [
  { value: 'Noto Sans TC', label: 'Noto Sans TC（中文）' },
  { value: 'Inter', label: 'Inter' },
  { value: 'Poppins', label: 'Poppins' },
];

const radiusOptions = [
  { value: 'none', label: '直角' },
  { value: 'small', label: '小圓角' },
  { value: 'medium', label: '中圓角' },
  { value: 'large', label: '大圓角' },
  { value: 'full', label: '全圓角' },
];

const selectStyle = {
  border: '1px solid #DCDCE4',
  color: '#32324D',
  background: '#FFFFFF',
};

export function ThemePanel({ theme, onChange }: Props) {
  const set = (key: keyof ThemeConfig, value: string) =>
    onChange({ ...theme, [key]: value });

  return (
    <>
      <div className="px-4 py-3" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#666687' }}>
          主題設定
        </p>
      </div>
      <div className="px-4 py-4 space-y-4">
        {/* Color row */}
        <div className="grid grid-cols-2 gap-3">
          <ColorField
            label="主色"
            value={theme.primaryColor ?? '#4945FF'}
            onChange={v => set('primaryColor', v)}
          />
          <ColorField
            label="副色"
            value={theme.secondaryColor ?? '#10B981'}
            onChange={v => set('secondaryColor', v)}
          />
        </div>

        {/* Font */}
        <div>
          <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#32324D' }}>
            字體
          </label>
          <select
            value={theme.fontFamily ?? 'Noto Sans TC'}
            onChange={e => set('fontFamily', e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-sm outline-none"
            style={selectStyle}
          >
            {fontOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Border radius */}
        <div>
          <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#32324D' }}>
            圓角樣式
          </label>
          <select
            value={theme.borderRadius ?? 'medium'}
            onChange={e => set('borderRadius', e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-sm outline-none"
            style={selectStyle}
          >
            {radiusOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>
    </>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#32324D' }}>
        {label}
      </label>
      <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-sm" style={{ border: '1px solid #DCDCE4', background: 'white' }}>
        <input
          type="color"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-6 h-6 rounded cursor-pointer border-0 p-0 bg-transparent"
        />
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="flex-1 text-xs font-mono outline-none bg-transparent"
          style={{ color: '#32324D', minWidth: 0 }}
        />
      </div>
    </div>
  );
}
