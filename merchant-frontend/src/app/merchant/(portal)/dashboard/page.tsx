import { redirect } from 'next/navigation';
import { getSessionToken, getMe } from '@/lib/auth';
import { getMerchantByOwner, getStrapiMedia } from '@/lib/strapi';
import Image from 'next/image';
import Link from 'next/link';

export default async function DashboardPage() {
  const token = await getSessionToken();
  if (!token) redirect('/merchant/login');

  const user = await getMe(token);
  if (!user) redirect('/merchant/login');

  const merchant = await getMerchantByOwner(user.id, token);
  const site = merchant?.site;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Strapi-style top bar */}
      <div className="bg-white px-10 py-5" style={{ borderBottom: '1px solid #DCDCE4' }}>
        <h1 className="text-xl font-semibold" style={{ color: '#32324D' }}>儀表板</h1>
        <p className="text-sm mt-0.5" style={{ color: '#666687' }}>
          管理您的形象網站
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-10 py-8">
        <div className="max-w-3xl space-y-6">

          {/* Merchant info card */}
          <div className="bg-white rounded-sm shadow-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
            <div className="px-6 py-4" style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#666687' }}>
                商家資訊
              </p>
            </div>
            <div className="px-6 py-5 flex items-center gap-5">
              {merchant?.logo ? (
                <Image
                  src={getStrapiMedia(merchant.logo.url) || ''}
                  alt={merchant.name}
                  width={56}
                  height={56}
                  className="rounded-sm object-cover"
                  style={{ border: '1px solid #DCDCE4' }}
                />
              ) : (
                <div
                  className="w-14 h-14 rounded-sm flex items-center justify-center text-2xl shrink-0"
                  style={{ background: '#EAE9FF', border: '1px solid #D9D8FF' }}
                >
                  🏪
                </div>
              )}
              <div>
                <p className="font-semibold" style={{ color: '#32324D' }}>
                  {merchant?.name || '—'}
                </p>
                <p className="text-sm mt-0.5" style={{ color: '#666687' }}>
                  {merchant?.contactEmail || user.email}
                </p>
              </div>
            </div>
          </div>

          {/* Site status card */}
          {site ? (
            <div className="bg-white rounded-sm shadow-sm overflow-hidden" style={{ border: '1px solid #DCDCE4' }}>
              <div
                className="px-6 py-4 flex items-center justify-between"
                style={{ borderBottom: '1px solid #DCDCE4', background: '#F6F6F9' }}
              >
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#666687' }}>
                  形象網站
                </p>
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  style={
                    site.publishedAt
                      ? { background: '#EAFBE7', color: '#328048', border: '1px solid #C6F0C2' }
                      : { background: '#FFF3CD', color: '#73530C', border: '1px solid #FFE0B2' }
                  }
                >
                  {site.publishedAt ? '已發布' : '草稿'}
                </span>
              </div>

              <div className="px-6 py-5 space-y-4">
                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                  <Field label="網站標題" value={site.title} />
                  <Field label="網址路徑"
                    value={`/site/${site.slug}`}
                    href={`/site/${site.slug}`}
                  />
                  <Field label="區塊數量" value={String(site.sections?.length ?? 0)} />
                  <Field label="主題色"
                    value={site.theme?.primaryColor || '未設定'}
                    color={site.theme?.primaryColor}
                  />
                </div>
              </div>

              <div className="px-6 py-4 flex items-center gap-3" style={{ borderTop: '1px solid #DCDCE4', background: '#F6F6F9' }}>
                <Link
                  href="/merchant/editor"
                  className="px-4 py-2 text-sm font-medium text-white rounded-sm transition-colors"
                  style={{ background: '#4945FF' }}
                >
                  編輯網站
                </Link>
                <Link
                  href="/merchant/editor/preview"
                  className="px-4 py-2 text-sm font-medium rounded-sm transition-colors"
                  style={{ color: '#32324D', border: '1px solid #DCDCE4', background: 'white' }}
                >
                  預覽
                </Link>
                {site.slug && (
                  <a
                    href={`/site/${site.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm font-medium rounded-sm transition-colors"
                    style={{ color: '#32324D', border: '1px solid #DCDCE4', background: 'white' }}
                  >
                    公開網址 ↗
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div
              className="bg-white rounded-sm text-center py-16"
              style={{ border: '2px dashed #DCDCE4' }}
            >
              <p className="text-4xl mb-3">🏗️</p>
              <p className="font-medium" style={{ color: '#32324D' }}>尚未建立形象網站</p>
              <p className="text-sm mt-1" style={{ color: '#666687' }}>請聯絡管理員為您建立網站</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  href,
  color,
}: {
  label: string;
  value: string;
  href?: string;
  color?: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium mb-1" style={{ color: '#666687' }}>{label}</p>
      <div className="flex items-center gap-2">
        {color && (
          <span
            className="w-4 h-4 rounded-sm inline-block shrink-0"
            style={{ background: color, border: '1px solid #DCDCE4' }}
          />
        )}
        {href ? (
          <a
            href={href}
            target="_blank"
            className="text-sm font-medium"
            style={{ color: '#4945FF' }}
          >
            {value}
          </a>
        ) : (
          <p className="text-sm font-medium" style={{ color: '#32324D' }}>{value}</p>
        )}
      </div>
    </div>
  );
}
