'use server';

import { getSessionToken } from '@/lib/auth';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export async function uploadImageAction(
  formData: FormData,
): Promise<{ id: number; url: string }[]> {
  const token = await getSessionToken();
  if (!token) throw new Error('未授權');

  const res = await fetch(`${STRAPI_URL}/api/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`上傳失敗 (${res.status}): ${text}`);
  }

  const data = await res.json();
  return (data as { id: number; url: string }[]).map(item => ({
    id: item.id,
    url: item.url,
  }));
}
