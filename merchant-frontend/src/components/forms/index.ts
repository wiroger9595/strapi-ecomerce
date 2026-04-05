import type { ComponentType } from 'react';
import type { FormProps } from './shared';

import { HeroForm } from './HeroForm';
import { FeaturesForm } from './FeaturesForm';
import { GalleryForm } from './GalleryForm';
import { TestimonialsForm } from './TestimonialsForm';
import { CTAForm } from './CTAForm';
import { ContactForm } from './ContactForm';
import { NavbarForm } from './NavbarForm';
import { FooterForm } from './FooterForm';
import { BannerForm } from './BannerForm';
import { LogoWallForm } from './LogoWallForm';
import { NumberStatsForm } from './NumberStatsForm';
import { ImageTextForm } from './ImageTextForm';
import { SlideShowForm } from './SlideShowForm';
import { HeroVideoForm } from './HeroVideoForm';
import { PartnerBrandForm } from './PartnerBrandForm';

export type { FormProps, UploadedImage } from './shared';

export const templateFormMap: Record<string, ComponentType<FormProps>> = {
  Hero: HeroForm,
  Features: FeaturesForm,
  ProductGrid: FeaturesForm,
  Gallery: GalleryForm,
  Testimonials: TestimonialsForm,
  CTA: CTAForm,
  Contact: ContactForm,
  Navbar: NavbarForm,
  Footer: FooterForm,
  Banner: BannerForm,
  LogoWall: LogoWallForm,
  NumberStats: NumberStatsForm,
  ImageText: ImageTextForm,
  SlideShow: SlideShowForm,
  HeroVideo: HeroVideoForm,
  PartnerBrand: PartnerBrandForm,
};
