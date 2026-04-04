import { redirect } from 'next/navigation';
import { getSessionToken, getMe } from '@/lib/auth';
import { getMerchantByOwner, getMaterials, getSitePages } from '@/lib/strapi';
import { SiteEditor } from '@/components/merchant/SiteEditor';

export default async function EditorPage() {
  const token = await getSessionToken();
  if (!token) redirect('/merchant/login');

  const user = await getMe(token);
  if (!user) redirect('/merchant/login');

  const merchant = await getMerchantByOwner(user.id, token);

  if (!merchant?.site) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: '#EAE9FF' }}
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="#4945FF" strokeWidth={1.5}>
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          <p className="font-medium" style={{ color: '#32324D' }}>尚未建立形象網站</p>
          <p className="text-sm mt-1" style={{ color: '#8E8EA9' }}>請聯絡管理員為您建立網站</p>
        </div>
      </div>
    );
  }

  const [materials, pages] = await Promise.all([
    getMaterials(token),
    getSitePages(merchant.site.documentId, token),
  ]);

  return (
    <SiteEditor
      site={merchant.site}
      merchant={merchant}
      materials={materials}
      initialPages={pages}
    />
  );
}
