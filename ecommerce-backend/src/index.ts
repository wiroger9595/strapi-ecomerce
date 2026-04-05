import type { Core } from '@strapi/strapi';

const DEFAULT_MATERIALS = [
  { Name: '頁首導覽',   Category: 'Navbar'       },
  { Name: '封面橫幅',   Category: 'Hero'         },
  { Name: '特色介紹',   Category: 'Features'     },
  { Name: '產品展示',   Category: 'ProductGrid'  },
  { Name: '圖片藝廊',   Category: 'Gallery'      },
  { Name: '數字成績',   Category: 'Testimonials' },
  { Name: '行動呼籲',   Category: 'CTA'          },
  { Name: '聯絡資訊',   Category: 'Contact'      },
  { Name: '廣告橫幅',   Category: 'Banner'       },
  { Name: '品牌合作牆', Category: 'LogoWall'     },
  { Name: '數字統計',   Category: 'NumberStats'  },
  { Name: '圖文解釋',   Category: 'ImageText'    },
  { Name: '輪播橫幅',   Category: 'SlideShow'    },
  { Name: '頁尾',       Category: 'Footer'       },
  { Name: '影音封面',   Category: 'HeroVideo'    },
  { Name: '品牌合作',   Category: 'PartnerBrand' },
];

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await seedDefaultMaterials(strapi);
  },
};

async function seedDefaultMaterials(strapi: Core.Strapi) {
  for (const template of DEFAULT_MATERIALS) {
    // 檢查是否已有任何版本（草稿或發布）
    const existing = await strapi.documents('api::material.material').findFirst({
      filters: { Category: { $eq: template.Category } },
      status: 'published',
    });

    if (!existing) {
      // 建立並立即發布
      const doc = await strapi.documents('api::material.material').create({
        data: { Name: template.Name, Category: template.Category },
      });
      await strapi.documents('api::material.material').publish({ documentId: doc.documentId });
      strapi.log.info(`[seed] Created & published material: ${template.Name} (${template.Category})`);
    }
  }
}
