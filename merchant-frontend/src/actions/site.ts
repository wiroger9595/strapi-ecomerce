'use server';

import { getSessionToken } from '@/lib/auth';
import type { ThemeConfig } from '@/lib/strapi';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

interface SectionPayload {
  material: string;
  content: Record<string, unknown>;
  images: number[];
}

interface SeoPayload {
  metaTitle?: string;
  metaDescription?: string;
}

interface TrackingPayload {
  facebookPixelId?: string;
  googleAnalyticsId?: string;
  googleTagManagerId?: string;
  lineTagId?: string;
}

interface UpdateSitePayload {
  sections: SectionPayload[];
  theme: ThemeConfig;
  seo?: SeoPayload;
  tracking?: TrackingPayload;
}

export async function updateSiteAction(
  documentId: string,
  payload: UpdateSitePayload,
) {
  const token = await getSessionToken();
  if (!token) throw new Error('未授權');

  const res = await fetch(`${STRAPI_URL}/api/merchant-sites/${documentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        sections: payload.sections,
        theme: payload.theme,
        ...(payload.seo ? { seo: payload.seo } : {}),
        ...(payload.tracking !== undefined ? { tracking: payload.tracking } : {}),
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`儲存失敗 (${res.status}): ${text}`);
  }

  // Publish so the public site URL is accessible
  await fetch(`${STRAPI_URL}/api/merchant-sites/${documentId}/actions/publish`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}
