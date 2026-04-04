import qs from 'qs';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export function getStrapiURL(path = '') {
  return `${STRAPI_URL}${path}`;
}

export function isVideoUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg|mov|m4v)(\?|$)/i.test(url);
}

export function getStrapiMedia(url: string | null | undefined) {
  if (!url) return null;
  if (url.startsWith('http') || url.startsWith('//')) return url;
  return `${STRAPI_URL}${url}`;
}

export async function fetchAPI<T = unknown>(
  path: string,
  urlParamsObject: Record<string, unknown> = {},
): Promise<T> {
  const queryString = qs.stringify(urlParamsObject, { encodeValuesOnly: true });
  const requestUrl = `${getStrapiURL(`/api${path}${queryString ? `?${queryString}` : ''}`)}`;

  const response = await fetch(requestUrl, {
    next: { revalidate: 60 },
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Strapi API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export async function authedFetchAPI<T = unknown>(
  path: string,
  token: string,
  urlParamsObject: Record<string, unknown> = {},
): Promise<T> {
  const queryString = qs.stringify(urlParamsObject, { encodeValuesOnly: true });
  const requestUrl = `${getStrapiURL(`/api${path}${queryString ? `?${queryString}` : ''}`)}`;

  const response = await fetch(requestUrl, {
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Strapi API error: ${response.status} ${response.statusText} — ${body}`);
  }
  return response.json();
}

export async function getMerchantSiteBySlug(slug: string) {
  const data = await fetchAPI<{ data: MerchantSiteData[] }>('/merchant-sites', {
    filters: { slug: { $eq: slug } },
    populate: {
      merchant: { populate: ['logo'] },
      seo: { populate: ['shareImage'] },
      sections: {
        populate: {
          material: { populate: ['Thumbnail'] },
          images: true,
        },
      },
      tracking: true,
    },
  });
  return data.data?.[0] ?? null;
}

export async function getMerchantByOwner(
  _userId: number,
  token: string,
): Promise<MerchantData | null> {
  const data = await authedFetchAPI<{ data: MerchantData | null }>('/merchant-profile', token);
  return data.data ?? null;
}

export async function getSitePages(_siteDocumentId: string, token: string): Promise<SitePageData[]> {
  try {
    const data = await authedFetchAPI<{ data: SitePageData[] }>('/my-pages', token);
    return data.data ?? [];
  } catch {
    return [];
  }
}

export async function getMaterials(token?: string): Promise<MaterialData[]> {
  try {
    const params = { populate: ['Thumbnail'], pagination: { pageSize: 100 } };
    const data = token
      ? await authedFetchAPI<{ data: MaterialData[] }>('/materials', token, params)
      : await fetchAPI<{ data: MaterialData[] }>('/materials', params);
    return data.data ?? [];
  } catch {
    return [];
  }
}

// --- Types ---

export type MaterialCategory = string;

export interface StrapiMedia {
  id?: number;
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
}

export interface MaterialData {
  id: number;
  documentId: string;
  Name: string;
  Category: MaterialCategory;
  Thumbnail?: StrapiMedia;
  Config?: Record<string, unknown>;
}

export interface BlockData {
  id: number;
  material?: MaterialData;
  content?: Record<string, unknown>;
  images?: StrapiMedia[];
}

export interface ThemeConfig {
  primaryColor?: string;
  secondaryColor?: string;
  fontFamily?: string;
  borderRadius?: string;
}

export interface MerchantData {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  logo?: StrapiMedia;
  description?: string;
  contactEmail?: string;
  contactPhone?: string;
  site?: MerchantSiteData;
}

export interface SitePageData {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  sortOrder: number;
  sections?: BlockData[];
  seo?: { metaTitle?: string; metaDescription?: string; shareImage?: StrapiMedia };
}

export interface MerchantSiteData {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  publishedAt?: string | null;
  merchant?: MerchantData;
  theme?: ThemeConfig;
  sections?: BlockData[];
  pages?: SitePageData[];
  seo?: { metaTitle?: string; metaDescription?: string; shareImage?: StrapiMedia };
  tracking?: {
    facebookPixelId?: string;
    googleAnalyticsId?: string;
    googleTagManagerId?: string;
    lineTagId?: string;
  };
}
