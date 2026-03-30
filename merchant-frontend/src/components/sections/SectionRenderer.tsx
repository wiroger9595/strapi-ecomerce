import type { ReactNode } from 'react';
import type { BlockData, MerchantData } from '@/lib/strapi';
import { HeroRenderer } from './HeroRenderer';
import { FeaturesRenderer } from './FeaturesRenderer';
import { GalleryRenderer } from './GalleryRenderer';
import { TestimonialsRenderer } from './TestimonialsRenderer';
import { CTARenderer } from './CTARenderer';
import { ContactRenderer } from './ContactRenderer';
import { FooterRenderer } from './FooterRenderer';
import { BannerRenderer } from './BannerRenderer';
import { NavbarRenderer } from './NavbarRenderer';

interface Props {
  block: BlockData;
  merchant?: MerchantData;
}

type RenderFn = (props: Props) => ReactNode;

const rendererMap: Record<string, RenderFn> = {
  Hero:         ({ block, merchant }) => <HeroRenderer block={block} merchant={merchant} />,
  Features:     ({ block })           => <FeaturesRenderer block={block} />,
  ProductGrid:  ({ block })           => <FeaturesRenderer block={block} />,
  Gallery:      ({ block })           => <GalleryRenderer block={block} />,
  Testimonials: ({ block })           => <TestimonialsRenderer block={block} />,
  CTA:          ({ block })           => <CTARenderer block={block} />,
  Contact:      ({ block })           => <ContactRenderer block={block} />,
  Footer:       ({ block, merchant }) => <FooterRenderer block={block} merchant={merchant} />,
  Banner:       ({ block })           => <BannerRenderer block={block} />,
  Navbar:       ({ block, merchant }) => <NavbarRenderer block={block} merchant={merchant} />,
};

export function SectionRenderer({ block, merchant }: Props) {
  const category = block.material?.Category ?? '';
  const render = rendererMap[category];
  return render ? <>{render({ block, merchant })}</> : null;
}
