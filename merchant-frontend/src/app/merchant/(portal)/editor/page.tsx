import { redirect } from 'next/navigation';
import { getSessionToken, getMe } from '@/lib/auth';
import { getMerchantByOwner, getMaterials } from '@/lib/strapi';
import { SiteEditor } from '@/components/merchant/SiteEditor';

export default async function EditorPage() {
  const token = await getSessionToken();
  if (!token) redirect('/merchant/login');

  const user = await getMe(token);
  if (!user) redirect('/merchant/login');

  const [merchant, materials] = await Promise.all([
    getMerchantByOwner(user.id, token),
    getMaterials(token),
  ]);

  if (!merchant?.site) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🏗️</p>
          <p className="text-gray-600 font-medium">尚未建立形象網站</p>
          <p className="text-gray-400 text-sm mt-1">請聯絡管理員為您建立網站</p>
        </div>
      </div>
    );
  }

  return (
    <SiteEditor
      site={merchant.site}
      merchant={merchant}
      materials={materials}
    />
  );
}
