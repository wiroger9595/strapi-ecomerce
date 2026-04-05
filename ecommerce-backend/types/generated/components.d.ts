import type { Schema, Struct } from '@strapi/strapi';

export interface MerchantTheme extends Struct.ComponentSchema {
  collectionName: 'components_merchant_themes';
  info: {
    description: '\u5546\u5BB6\u7DB2\u7AD9\u4E3B\u984C\u8272\u5F69\u8207\u5B57\u578B\u8A2D\u5B9A';
    displayName: 'Theme';
  };
  attributes: {
    borderRadius: Schema.Attribute.String;
    fontFamily: Schema.Attribute.String;
    primaryColor: Schema.Attribute.String;
    secondaryColor: Schema.Attribute.String;
  };
}

export interface MerchantTracking extends Struct.ComponentSchema {
  collectionName: 'components_merchant_trackings';
  info: {
    description: '\u7B2C\u4E09\u65B9\u8FFD\u8E64\u50CF\u7D20\u8207\u5206\u6790\u5DE5\u5177\u8A2D\u5B9A';
    displayName: 'Tracking';
  };
  attributes: {
    facebookPixelId: Schema.Attribute.String;
    googleAnalyticsId: Schema.Attribute.String;
    googleTagManagerId: Schema.Attribute.String;
    lineTagId: Schema.Attribute.String;
  };
}

export interface SectionsBlock extends Struct.ComponentSchema {
  collectionName: 'components_sections_blocks';
  info: {
    description: '\u901A\u7528\u5340\u584A\uFF0C\u900F\u904E Material \u7684 Category \u6C7A\u5B9A\u6E32\u67D3\u65B9\u5F0F';
    displayName: 'Block';
  };
  attributes: {
    content: Schema.Attribute.JSON;
    images: Schema.Attribute.Media<'images' | 'videos', true>;
    material: Schema.Attribute.Relation<'oneToOne', 'api::material.material'>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    Description: Schema.Attribute.String;
    material: Schema.Attribute.Relation<'oneToOne', 'api::material.material'>;
    Title: Schema.Attribute.String;
  };
}

export interface SectionsProductGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_product_grids';
  info: {
    displayName: 'ProductGrid';
  };
  attributes: {
    Description: Schema.Attribute.String;
    material: Schema.Attribute.Relation<'oneToOne', 'api::material.material'>;
    Title: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'merchant.theme': MerchantTheme;
      'merchant.tracking': MerchantTracking;
      'sections.block': SectionsBlock;
      'sections.hero': SectionsHero;
      'sections.product-grid': SectionsProductGrid;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
