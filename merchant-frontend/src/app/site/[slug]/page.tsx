import { notFound } from 'next/navigation';
import { getMerchantSiteBySlug, type BlockData } from '@/lib/strapi';
import { generateThemeCSS } from '@/lib/theme';
import { SectionRenderer } from '@/components/sections/SectionRenderer';
import { DefaultMerchantPage } from '@/components/sections/DefaultMerchantPage';
import { SiteNavbar } from '@/components/sections/SiteNavbar';
import { TrackingScripts } from '@/components/sections/TrackingScripts';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const site = await getMerchantSiteBySlug(slug);
  if (!site) return { title: '找不到網站' };

  return {
    title: site.seo?.metaTitle || site.title,
    description: site.seo?.metaDescription || `${site.title} - 形象網站`,
  };
}

export default async function SitePage({ params }: Props) {
  const { slug } = await params;
  const site = await getMerchantSiteBySlug(slug);

  if (!site) notFound();

  // Sections with a linked Material
  const validSections = (site.sections ?? []).filter(
    (block: BlockData) => block.material?.Category,
  );

  // Collect all images from sections (for default page gallery)
  const allImages = (site.sections ?? []).flatMap((b: BlockData) => b.images ?? []);

  const themeCSS = generateThemeCSS(site.theme);

  // No configured sections → show beautiful default page
  if (validSections.length === 0) {
    return <DefaultMerchantPage merchant={site.merchant} siteName={site.title} images={allImages} />;
  }

  const hasNavbar = validSections.some((b: BlockData) => b.material?.Category === 'Navbar');

  return (
    <>
      <TrackingScripts tracking={site.tracking} />
      <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
      {!hasNavbar && <SiteNavbar merchant={site.merchant} siteTitle={site.title} />}
      <main className="min-h-screen">
        {validSections.map((block: BlockData, index: number) => (
          <SectionRenderer
            key={`${block.material?.Category}-${index}`}
            block={block}
            merchant={site.merchant}
          />
        ))}
      </main>
    </>
  );
}
