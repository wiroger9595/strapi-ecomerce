'use client';

import { Input, Field, AddButton, RemoveButton, Divider, LayoutToggle, type FormProps } from './shared';

type NavLink = { label: string; url: string };
type LinkColumn = { title: string; links: NavLink[] };
type SocialLink = { platform: string; url: string };

const platforms = ['Facebook', 'Instagram', 'Line', 'YouTube', 'Twitter', 'LinkedIn', 'TikTok'];

// Wireframe icons: blue rect = brand image, grey rects = link columns
const Icon = ({ img, links }: { img?: 'L'|'C'|'R'; links?: 'L'|'C'|'R' }) => (
  <svg viewBox="0 0 44 28" className="w-11 h-7">
    {/* brand block */}
    {img === 'L' && <rect x="2"  y="4" width="11" height="20" rx="2" fill="#4945FF" opacity="0.45"/>}
    {img === 'C' && <rect x="16" y="3" width="12" height="9"  rx="2" fill="#4945FF" opacity="0.45"/>}
    {img === 'R' && <rect x="31" y="4" width="11" height="20" rx="2" fill="#4945FF" opacity="0.45"/>}
    {/* link columns (3 blocks) */}
    {links === 'R' && <>
      <rect x="16" y="5"  width="8" height="3" rx="1" fill="#8E8EA9" opacity="0.55"/>
      <rect x="16" y="10" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="16" y="14" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="26" y="5"  width="8" height="3" rx="1" fill="#8E8EA9" opacity="0.55"/>
      <rect x="26" y="10" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="26" y="14" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
    </>}
    {links === 'L' && <>
      <rect x="2"  y="5"  width="8" height="3" rx="1" fill="#8E8EA9" opacity="0.55"/>
      <rect x="2"  y="10" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="2"  y="14" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="12" y="5"  width="8" height="3" rx="1" fill="#8E8EA9" opacity="0.55"/>
      <rect x="12" y="10" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="12" y="14" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
    </>}
    {links === 'C' && <>
      <rect x="4"  y="16" width="8" height="3" rx="1" fill="#8E8EA9" opacity="0.55"/>
      <rect x="4"  y="20" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="18" y="16" width="8" height="3" rx="1" fill="#8E8EA9" opacity="0.55"/>
      <rect x="18" y="20" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
      <rect x="32" y="16" width="8" height="3" rx="1" fill="#8E8EA9" opacity="0.55"/>
      <rect x="32" y="20" width="6" height="2" rx="1" fill="#8E8EA9" opacity="0.35"/>
    </>}
    {/* bottom bar */}
    <rect x="2" y="25" width="40" height="2" rx="1" fill="#8E8EA9" opacity="0.2"/>
  </svg>
);

function Stepper({ value, min, max, onChange }: { value: number; min: number; max: number; onChange: (n: number) => void }) {
  const btn = (label: string, next: number, disabled: boolean) => (
    <button type="button" disabled={disabled} onClick={() => onChange(next)}
      className="w-6 h-6 flex items-center justify-center text-sm font-medium"
      style={{ border: '1px solid #DCDCE4', background: disabled ? '#F6F6F9' : 'white', color: disabled ? '#C0C0CF' : '#32324D', borderRadius: label === '−' ? '3px 0 0 3px' : '0 3px 3px 0' }}>
      {label}
    </button>
  );
  return (
    <div className="flex items-center">
      {btn('−', value - 1, value <= min)}
      <span className="h-6 px-2 flex items-center justify-center text-xs"
        style={{ border: '1px solid #DCDCE4', borderLeft: 'none', borderRight: 'none', color: '#32324D', minWidth: '28px' }}>
        {value}
      </span>
      {btn('+', value + 1, value >= max)}
    </div>
  );
}

export function FooterForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const columns = (content.columns as LinkColumn[]) ?? [];
  const socialLinks = (content.socialLinks as SocialLink[]) ?? [];
  const layout = (content.layout as string) ?? 'img-left';
  const height = (content.height as number) ?? 200;

  // Which parts are visible for the current layout
  const showImage = ['img-left', 'img-center', 'img-right', 'img-only'].includes(layout);
  const showLinksSection = ['img-left', 'img-center', 'img-right', 'links-only'].includes(layout);

  const colCount = columns.length;
  const rowCount = columns.length > 0 ? Math.max(0, ...columns.map(c => c.links.length)) : 0;

  const setColCount = (n: number) => {
    if (n < 1 || n > 6) return;
    if (n > colCount) {
      const add = Array.from({ length: n - colCount }, () => ({
        title: '',
        links: Array.from({ length: rowCount }, () => ({ label: '', url: '' })),
      }));
      set('columns', [...columns, ...add]);
    } else {
      set('columns', columns.slice(0, n));
    }
  };

  const setRowCount = (n: number) => {
    if (n < 0 || n > 12) return;
    const next = columns.map(col => {
      const links = [...col.links];
      while (links.length < n) links.push({ label: '', url: '' });
      return { ...col, links: links.slice(0, n) };
    });
    set('columns', next);
  };

  const updateColumn = (ci: number, patch: Partial<LinkColumn>) => {
    const next = [...columns]; next[ci] = { ...next[ci], ...patch }; set('columns', next);
  };
  const updateColLink = (ci: number, li: number, patch: Partial<NavLink>) => {
    const nextCols = [...columns];
    const nextLinks = [...nextCols[ci].links];
    nextLinks[li] = { ...nextLinks[li], ...patch };
    nextCols[ci] = { ...nextCols[ci], links: nextLinks };
    set('columns', nextCols);
  };

  return (
    <div>
      <LayoutToggle
        label="頁尾版型"
        value={layout}
        onChange={v => set('layout', v)}
        options={[
          { value: 'img-left',   label: '圖左連結右', icon: <Icon img="L" links="R" /> },
          { value: 'img-center', label: '圖上連結下', icon: <Icon img="C" links="C" /> },
          { value: 'img-right',  label: '連結左圖右', icon: <Icon img="R" links="L" /> },
          { value: 'img-only',   label: '只有圖片',   icon: <Icon img="C" /> },
          { value: 'links-only', label: '只有連結',   icon: <Icon links="C" /> },
          { value: 'empty',      label: '僅版權列',   icon: <Icon /> },
        ]}
      />

      {/* Height slider */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>頁尾最小高度</p>
          <span className="text-xs font-mono" style={{ color: '#666' }}>{height}px</span>
        </div>
        <input type="range" min={100} max={600} step={8} value={height}
          onChange={e => set('height', Number(e.target.value))}
          className="w-full" style={{ accentColor: '#4945FF' }}
        />
        <div className="flex justify-between text-xs mt-0.5" style={{ color: '#8E8EA9' }}>
          <span>100px</span><span>600px</span>
        </div>
      </div>

      <Divider />

      {/* Link columns — only when layout includes links */}
      {showLinksSection && (
        <>
          <div className="mb-5">
            {/* Grid dimension controls */}
            <div className="flex items-center gap-3 mb-3">
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#32324D' }}>連結欄位</p>
              <div className="ml-auto flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs" style={{ color: '#8E8EA9' }}>水平欄</span>
                  <Stepper value={colCount} min={1} max={6} onChange={setColCount} />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs" style={{ color: '#8E8EA9' }}>垂直列</span>
                  <Stepper value={rowCount} min={0} max={12} onChange={setRowCount} />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {columns.map((col, ci) => (
                <div key={ci} className="rounded-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
                  <div className="flex items-center gap-2 px-3 py-2" style={{ background: '#F6F6F9', borderBottom: '1px solid #DCDCE4' }}>
                    <input value={col.title}
                      onChange={e => updateColumn(ci, { title: e.target.value })}
                      placeholder="欄位標題（如：關於我們）"
                      className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                      style={{ border: '1px solid #DCDCE4', background: 'white', color: '#32324D' }}
                    />
                    <RemoveButton onClick={() => set('columns', columns.filter((_, fi) => fi !== ci))} />
                  </div>
                  <div className="px-3 py-2 space-y-1.5">
                    {col.links.map((link, li) => (
                      <div key={li} className="flex gap-2 items-center">
                        <input value={link.label}
                          onChange={e => updateColLink(ci, li, { label: e.target.value })}
                          placeholder="連結名稱"
                          className="text-sm px-2 py-1.5 rounded-sm outline-none"
                          style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '100px' }}
                        />
                        <input value={link.url}
                          onChange={e => updateColLink(ci, li, { url: e.target.value })}
                          placeholder="https:// 或 #anchor"
                          className="flex-1 text-sm px-2 py-1.5 rounded-sm outline-none"
                          style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
                        />
                        <RemoveButton onClick={() => updateColumn(ci, { links: col.links.filter((_, fi) => fi !== li) })} />
                      </div>
                    ))}
                    <button type="button"
                      onClick={() => updateColumn(ci, { links: [...col.links, { label: '', url: '' }] })}
                      className="text-xs mt-1" style={{ color: '#4945FF' }}>
                      + 新增連結
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Divider />
        </>
      )}

      {/* Brand info — only when layout includes image */}
      {showImage && (
        <>
          <Field label="Facebook 粉絲專頁網址" hint="留空則不顯示">
            <Input value={(content.facebookPageUrl as string) ?? ''} onChange={v => set('facebookPageUrl', v)} placeholder="https://www.facebook.com/..." />
          </Field>
          <Field label="Facebook 粉絲專頁名稱">
            <Input value={(content.facebookPageName as string) ?? ''} onChange={v => set('facebookPageName', v)} placeholder="品牌名稱" />
          </Field>
          <Divider />
          <div className="mb-5">
            <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>社群連結</p>
            <div className="space-y-2">
              {socialLinks.map((link, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <select value={link.platform}
                    onChange={e => { const u = [...socialLinks]; u[i] = { ...u[i], platform: e.target.value }; set('socialLinks', u); }}
                    className="text-sm px-2 py-2 rounded-sm outline-none shrink-0"
                    style={{ border: '1px solid #DCDCE4', color: '#32324D', width: '110px' }}>
                    {platforms.map(p => <option key={p}>{p}</option>)}
                  </select>
                  <input type="url" value={link.url}
                    onChange={e => { const u = [...socialLinks]; u[i] = { ...u[i], url: e.target.value }; set('socialLinks', u); }}
                    placeholder="https://..." className="flex-1 text-sm px-3 py-2 rounded-sm outline-none"
                    style={{ border: '1px solid #DCDCE4', color: '#32324D' }}
                  />
                  <RemoveButton onClick={() => set('socialLinks', socialLinks.filter((_, si) => si !== i))} />
                </div>
              ))}
            </div>
            <AddButton onClick={() => set('socialLinks', [...socialLinks, { platform: 'Facebook', url: '' }])} label="新增社群" />
          </div>
          <Divider />
        </>
      )}

      <Field label="版權文字" hint="留空則自動產生">
        <Input value={(content.copyright as string) ?? ''} onChange={v => set('copyright', v)} placeholder={`© ${new Date().getFullYear()} 品牌名稱`} />
      </Field>
      <Field label="底部說明文字" hint="如：最佳瀏覽環境說明">
        <Input value={(content.bottomNote as string) ?? ''} onChange={v => set('bottomNote', v)} placeholder="本站最佳瀏覽環境..." />
      </Field>
    </div>
  );
}
