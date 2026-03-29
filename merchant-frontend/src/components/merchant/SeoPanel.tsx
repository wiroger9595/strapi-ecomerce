'use client';

export interface SeoConfig {
  metaTitle?: string;
  metaDescription?: string;
}

interface Props {
  seo: SeoConfig;
  onChange: (seo: SeoConfig) => void;
}

const inputCls = 'w-full text-sm px-3 py-2 rounded-sm outline-none';
const inputStyle = { border: '1px solid #DCDCE4', color: '#32324D', background: '#FFFFFF' };
const inputFocus = { border: '1px solid #4945FF', boxShadow: '0 0 0 2px rgba(73,69,255,0.15)' };

export function SeoPanel({ seo, onChange }: Props) {
  const set = (key: keyof SeoConfig, value: string) =>
    onChange({ ...seo, [key]: value });

  const titleLen = (seo.metaTitle ?? '').length;
  const descLen  = (seo.metaDescription ?? '').length;

  return (
    <>
      <div className="px-4 py-3" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#666687' }}>
          SEO 設定
        </p>
      </div>
      <div className="px-4 py-4 space-y-4">
        {/* Meta Title */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>
              頁面標題
            </label>
            <span className="text-xs" style={{ color: titleLen > 60 ? '#D02B20' : '#8E8EA9' }}>
              {titleLen}/60
            </span>
          </div>
          <input
            type="text"
            value={seo.metaTitle ?? ''}
            onChange={e => set('metaTitle', e.target.value)}
            placeholder="顯示在搜尋結果的標題"
            className={inputCls}
            style={inputStyle}
            onFocus={e => Object.assign(e.currentTarget.style, inputFocus)}
            onBlur={e => Object.assign(e.currentTarget.style, inputStyle)}
          />
        </div>

        {/* Meta Description */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>
              頁面描述
            </label>
            <span className="text-xs" style={{ color: descLen > 160 ? '#D02B20' : '#8E8EA9' }}>
              {descLen}/160
            </span>
          </div>
          <textarea
            value={seo.metaDescription ?? ''}
            onChange={e => set('metaDescription', e.target.value)}
            placeholder="顯示在搜尋結果的描述文字"
            rows={3}
            className={inputCls}
            style={{ ...inputStyle, resize: 'vertical' }}
            onFocus={e => Object.assign(e.currentTarget.style, { ...inputStyle, ...inputFocus })}
            onBlur={e => Object.assign(e.currentTarget.style, inputStyle)}
          />
        </div>

        {/* Hint */}
        <p className="text-xs leading-relaxed" style={{ color: '#8E8EA9' }}>
          標題建議 30–60 字、描述建議 70–160 字，有助於提升 Google 搜尋排名。
        </p>
      </div>
    </>
  );
}
