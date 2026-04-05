export type TemplateSection = 'header' | 'body' | 'footer';
export type TemplateGroup =
  | '視覺吸引'
  | '服務產品'
  | '其他'
  | '圖像展示'
  | '數據信任'
  | '行動轉換';

export interface TemplateMetadata {
  label: string;
  color: { bg: string; text: string };
  defaultContent: Record<string, unknown>;
  section: TemplateSection;
  group?: TemplateGroup;   // only for body templates
  unique?: boolean;        // if true, only one per site
}

export const templateRegistry: Record<string, TemplateMetadata> = {
  Navbar: {
    label: '頁首導覽',
    color: { bg: '#E8F0FE', text: '#1A56DB' },
    section: 'header',
    unique: true,
    defaultContent: {
      style: 'white',
      links: [],
      ctaText: '聯絡我們',
      ctaLink: '#contact',
      showSearch: false,
      showAccount: false,
      showCart: false,
      showWishlist: false,
    },
  },
  Hero: {
    label: '封面橫幅',
    color: { bg: '#EAE9FF', text: '#4945FF' },
    section: 'body',
    group: '視覺吸引',
    defaultContent: {
      layout: 'split-right',
      buttonAlign: 'left',
      title: '',
      subtitle: '',
      description: '',
      bullets: [],
      primaryButtonText: '',
      primaryButtonLink: '#contact',
      secondaryButtonText: '',
      secondaryButtonLink: '',
    },
  },
  Features: {
    label: '特色介紹',
    color: { bg: '#FFF3CD', text: '#73530C' },
    section: 'body',
    group: '服務產品',
    defaultContent: {
      layout: 'grid-2',
      title: '',
      description: '',
      items: [],
    },
  },
  ProductGrid: {
    label: '產品展示',
    color: { bg: '#EAFBE7', text: '#328048' },
    section: 'body',
    group: '服務產品',
    defaultContent: {
      layout: 'grid-2',
      title: '',
      description: '',
      items: [],
    },
  },
  Gallery: {
    label: '圖片藝廊',
    color: { bg: '#F0F8FF', text: '#1A6DB5' },
    section: 'body',
    group: '圖像展示',
    defaultContent: {
      title: '',
      description: '',
      stats: [],
    },
  },
  Testimonials: {
    label: '數字成績',
    color: { bg: '#FFF0F3', text: '#D02B20' },
    section: 'body',
    group: '數據信任',
    defaultContent: {
      title: '',
      items: [],
    },
  },
  CTA: {
    label: '行動呼籲',
    color: { bg: '#FFE8CC', text: '#B35C00' },
    section: 'body',
    group: '行動轉換',
    defaultContent: {
      layout: 'centered',
      buttonAlign: 'center',
      title: '',
      description: '',
      primaryButtonText: '',
      primaryButtonLink: '#contact',
      secondaryButtonText: '',
      secondaryButtonLink: '',
    },
  },
  Contact: {
    label: '聯絡資訊',
    color: { bg: '#E8F5E9', text: '#1B5E20' },
    section: 'body',
    group: '行動轉換',
    defaultContent: {
      title: '',
      description: '',
      email: '',
      phone: '',
      address: '',
      lineId: '',
    },
  },
  Banner: {
    label: '廣告橫幅',
    color: { bg: '#FFF3E0', text: '#E65100' },
    section: 'body',
    group: '視覺吸引',
    defaultContent: {
      layout: 'overlay',
      title: '',
      subtitle: '',
      buttonText: '',
      buttonLink: '',
    },
  },
  Footer: {
    label: '頁尾',
    color: { bg: '#F3F4F6', text: '#374151' },
    section: 'footer',
    unique: true,
    defaultContent: {
      layout: 'img-left',
      columns: [],
      socialLinks: [],
      copyright: '',
      bottomNote: '',
      facebookPageUrl: '',
      facebookPageName: '',
    },
  },
  LogoWall: {
    label: '品牌合作牆',
    color: { bg: '#E8F5E9', text: '#1B5E20' },
    section: 'body',
    group: '圖像展示',
    defaultContent: {
      title: '',
      subtitle: '',
      columns: '5',
      bgColor: 'gray',
      items: [],
    },
  },
  NumberStats: {
    label: '數字統計',
    color: { bg: '#FFF9E6', text: '#92620A' },
    section: 'body',
    group: '數據信任',
    defaultContent: {
      title: '',
      subtitle: '',
      bgStyle: 'brand',
      ctaText: '',
      ctaLink: '',
      items: [],
    },
  },
  PartnerBrand: {
    label: '品牌合作',
    color: { bg: '#FFF3E0', text: '#E65100' },
    section: 'body',
    group: '其他',
    defaultContent: {
      title: '',
      subtitle: '',
      items: [],
    },
  },
  SlideShow: {
    label: '輪播橫幅',
    color: { bg: '#E0F2FE', text: '#0369A1' },
    section: 'body',
    group: '視覺吸引',
    defaultContent: {
      slides: [],
      autoPlay: true,
      interval: 5,
      overlayOpacity: 55,
      textPosition: 'left',
      height: 520,
    },
  },
  HeroVideo: {
    label: '影音封面',
    color: { bg: '#E0FAF0', text: '#0A7A50' },
    section: 'body',
    group: '視覺吸引',
    defaultContent: {
      badge: '',
      title: '',
      description: '',
      primaryButtonText: '',
      primaryButtonLink: '#contact',
      secondaryButtonText: '',
      secondaryButtonLink: '',
      cardCaption: '',
      cardSubCaption: '',
      cardBg: 'mint',
    },
  },
  ImageText: {
    label: '圖文解釋',
    color: { bg: '#F3E8FF', text: '#6B21A8' },
    section: 'body',
    group: '服務產品',
    defaultContent: {
      title: '',
      badge: '',
      items: [],
    },
  },
};

/** 取得模板的 label（未知 category 回傳 category 本身）*/
export function getTemplateLabel(category: string): string {
  return templateRegistry[category]?.label ?? category;
}

/** 取得模板的色彩設定（未知 category 回傳預設灰色）*/
export function getTemplateColor(category: string): { bg: string; text: string } {
  return templateRegistry[category]?.color ?? { bg: '#F3F4F6', text: '#374151' };
}

/** 取得模板的預設 content（新增 block 時使用）*/
export function getDefaultContent(category: string): Record<string, unknown> {
  return templateRegistry[category]?.defaultContent ?? {};
}

/** 取得模板所屬的大分區 */
export function getTemplateSection(category: string): TemplateSection {
  return templateRegistry[category]?.section ?? 'body';
}

/** 此模板是否為唯一（同一 site 只能有一個）*/
export function isTemplateUnique(category: string): boolean {
  return templateRegistry[category]?.unique ?? false;
}

/** 取得 body 分組名稱 */
export function getTemplateGroup(category: string): TemplateGroup | undefined {
  return templateRegistry[category]?.group;
}
