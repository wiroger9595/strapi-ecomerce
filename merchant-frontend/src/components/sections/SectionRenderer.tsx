import type { BlockData, MerchantData } from '@/lib/strapi';
import { HeroRenderer } from './HeroRenderer';
import { FeaturesRenderer } from './FeaturesRenderer';
import { GalleryRenderer } from './GalleryRenderer';
import { TestimonialsRenderer } from './TestimonialsRenderer';
import { CTARenderer } from './CTARenderer';
import { ContactRenderer } from './ContactRenderer';
import { FooterRenderer } from './FooterRenderer';
import { BannerRenderer } from './BannerRenderer';

interface Props {
  block: BlockData;
  merchant?: MerchantData;
}

export function SectionRenderer({ block, merchant }: Props) {
  const category = block.material?.Category;

  switch (category) {
    case 'Hero':
      return <HeroRenderer block={block} merchant={merchant} />;
    case 'Features':
      return <FeaturesRenderer block={block} />;
    case 'ProductGrid':
      return <FeaturesRenderer block={block} />;
    case 'Gallery':
      return <GalleryRenderer block={block} />;
    case 'Testimonials':
      return <TestimonialsRenderer block={block} />;
    case 'CTA':
      return <CTARenderer block={block} />;
    case 'Contact':
      return <ContactRenderer block={block} />;
    case 'Footer':
      return <FooterRenderer block={block} merchant={merchant} />;
    case 'Banner':
      return <BannerRenderer block={block} />;
    default:
      return null;
  }
}
