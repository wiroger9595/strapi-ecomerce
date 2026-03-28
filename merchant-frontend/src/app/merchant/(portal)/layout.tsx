import { redirect } from 'next/navigation';
import { getSessionToken, getMe } from '@/lib/auth';
import { getMerchantByOwner } from '@/lib/strapi';
import { MerchantShell } from '@/components/merchant/MerchantShell';

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const token = await getSessionToken();
  if (!token) redirect('/merchant/login');

  const user = await getMe(token);
  if (!user) redirect('/merchant/login');

  const merchant = await getMerchantByOwner(user.id, token);

  return (
    <MerchantShell
      merchantName={merchant?.name}
      userEmail={user.email}
      siteSlug={merchant?.site?.slug}
    >
      {children}
    </MerchantShell>
  );
}
