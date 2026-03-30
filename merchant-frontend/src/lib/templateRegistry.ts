export interface TemplateMetadata {
  label: string;
  color: { bg: string; text: string };
  defaultContent: Record<string, unknown>;
}

export const templateRegistry: Record<string, TemplateMetadata> = {
  Navbar: {
    label: '頁首導覽',
    color: { bg: '#E8F0FE', text: '#1A56DB' },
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
    defaultContent: {
      title: '',
      description: '',
      stats: [],
    },
  },
  Testimonials: {
    label: '數字成績',
    color: { bg: '#FFF0F3', text: '#D02B20' },
    defaultContent: {
      title: '',
      items: [],
    },
  },
  CTA: {
    label: '行動呼籲',
    color: { bg: '#FFE8CC', text: '#B35C00' },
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
    defaultContent: {
      columns: [],
      socialLinks: [],
      copyright: '',
      bottomNote: '',
      facebookPageUrl: '',
      facebookPageName: '',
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
