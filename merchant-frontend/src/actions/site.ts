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

// ── Site-level (theme + tracking only) ─────────────────────────────────────

interface UpdateSitePayload {
  theme: ThemeConfig;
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
        theme: payload.theme,
        ...(payload.tracking !== undefined ? { tracking: payload.tracking } : {}),
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`儲存失敗 (${res.status}): ${text}`);
  }

  await fetch(`${STRAPI_URL}/api/merchant-sites/${documentId}/actions/publish`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  });

  return res.json();
}

// ── Page CRUD ───────────────────────────────────────────────────────────────

interface UpdatePagePayload {
  sections: SectionPayload[];
  seo?: SeoPayload;
}

export async function updatePageAction(
  pageDocumentId: string,
  payload: UpdatePagePayload,
) {
  const token = await getSessionToken();
  if (!token) throw new Error('未授權');

  const res = await fetch(`${STRAPI_URL}/api/my-pages/${pageDocumentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      sections: payload.sections,
      ...(payload.seo ? { seo: payload.seo } : {}),
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`頁面儲存失敗 (${res.status}): ${text}`);
  }

  return res.json();
}

interface CreatePagePayload {
  title: string;
  slug: string;
  sortOrder: number;
  siteDocumentId: string;
}

export async function createPageAction(payload: CreatePagePayload) {
  const token = await getSessionToken();
  if (!token) throw new Error('未授權');

  const res = await fetch(`${STRAPI_URL}/api/my-pages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title: payload.title,
      slug: payload.slug,
      sortOrder: payload.sortOrder,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`新增頁面失敗 (${res.status}): ${text}`);
  }

  const json = await res.json();
  return json.data as { documentId: string; title: string; slug: string; sortOrder: number };
}

export async function deletePageAction(pageDocumentId: string) {
  const token = await getSessionToken();
  if (!token) throw new Error('未授權');

  const res = await fetch(`${STRAPI_URL}/api/my-pages/${pageDocumentId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`刪除頁面失敗 (${res.status}): ${text}`);
  }
}

export async function updatePageOrderAction(pageDocumentId: string, sortOrder: number) {
  const token = await getSessionToken();
  if (!token) throw new Error('未授權');

  await fetch(`${STRAPI_URL}/api/my-pages/${pageDocumentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ sortOrder }),
  });
}
