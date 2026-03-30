'use client';

import { Input, Field, AddButton, RemoveButton, Divider, type FormProps } from './shared';

type NavLink = { label: string; url: string };
type LinkColumn = { title: string; links: NavLink[] };
type SocialLink = { platform: string; url: string };

const platforms = ['Facebook', 'Instagram', 'Line', 'YouTube', 'Twitter', 'LinkedIn', 'TikTok'];

export function FooterForm({ content, onChange }: FormProps) {
  const set = (key: string, value: unknown) => onChange({ ...content, [key]: value });
  const columns = (content.columns as LinkColumn[]) ?? [];
  const socialLinks = (content.socialLinks as SocialLink[]) ?? [];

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
      <Field label="Facebook 粉絲專頁網址" hint="顯示於頁尾左側的追蹤連結">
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

      <div className="mb-5">
        <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#32324D' }}>連結欄位</p>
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
        <AddButton onClick={() => set('columns', [...columns, { title: '', links: [] }])} label="新增欄位" />
      </div>

      <Divider />

      <Field label="版權文字" hint="留空則自動產生">
        <Input value={(content.copyright as string) ?? ''} onChange={v => set('copyright', v)} placeholder={`© ${new Date().getFullYear()} 品牌名稱`} />
      </Field>
      <Field label="底部說明文字" hint="如：最佳瀏覽環境說明">
        <Input value={(content.bottomNote as string) ?? ''} onChange={v => set('bottomNote', v)} placeholder="本站最佳瀏覽環境..." />
      </Field>
    </div>
  );
}
