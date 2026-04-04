import { factories } from '@strapi/strapi';
import type { Context } from 'koa';

async function getUserFromJwt(strapi: any, ctx: Context) {
  const header = (ctx.request.headers['authorization'] as string) ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try {
    const payload = await strapi.plugin('users-permissions').service('jwt').verify(token);
    return await strapi.db.query('plugin::users-permissions.user').findOne({ where: { id: payload.id } });
  } catch {
    return null;
  }
}

async function getMerchantSite(strapi: any, userId: number) {
  const merchants = await strapi.db.query('api::merchant.merchant').findMany({
    where: { owner: { id: userId } },
    populate: { site: true },
  });
  return merchants[0]?.site as { id: number; documentId: string } | undefined;
}

export default factories.createCoreController('api::merchant.merchant', ({ strapi }) => ({

  async getMyMerchant(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized();

    const results = await strapi.db.query('api::merchant.merchant').findMany({
      where: { owner: { id: user.id } },
      populate: {
        logo: true,
        site: {
          populate: {
            sections: {
              populate: {
                material: { populate: ['Thumbnail'] },
                images: true,
              },
            },
          },
        },
      },
    });

    let merchant = results[0] ?? null;
    if (!merchant) return ctx.send({ data: null });

    // Auto-create MerchantSite if merchant has none
    if (!merchant.site) {
      const baseSlug = (merchant.name ?? user.email)
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'site';

      let slug = baseSlug;
      let suffix = 1;
      while (true) {
        const existing = await strapi.db.query('api::merchant-site.merchant-site').findOne({ where: { slug } });
        if (!existing) break;
        slug = `${baseSlug}-${suffix++}`;
      }

      await strapi.documents('api::merchant-site.merchant-site').create({
        data: {
          title: `${merchant.name ?? '商家'} 形象網站`,
          slug,
          merchant: merchant.documentId,
          publishedAt: new Date().toISOString(),
        },
      });

      // Re-fetch with site populated
      const updated = await strapi.db.query('api::merchant.merchant').findMany({
        where: { owner: { id: user.id } },
        populate: {
          logo: true,
          site: {
            populate: {
              sections: {
                populate: {
                  material: { populate: ['Thumbnail'] },
                  images: true,
                },
              },
            },
          },
        },
      });
      merchant = updated[0] ?? merchant;
    }

    return ctx.send({ data: merchant });
  },

  async provision(ctx) {
    const adminSecret = process.env.ADMIN_API_SECRET;
    if (!adminSecret || ctx.request.headers['authorization'] !== `Bearer ${adminSecret}`) {
      return ctx.unauthorized('Unauthorized');
    }

    const { name, email, password, siteName, siteSlug } = ctx.request.body as {
      name: string;
      email: string;
      password: string;
      siteName?: string;
      siteSlug?: string;
    };

    if (!name || !email || !password) {
      return ctx.badRequest('name, email, password 為必填');
    }

    // Check email not already in use
    const existingUser = await strapi.db.query('plugin::users-permissions.user').findOne({
      where: { email },
    });
    if (existingUser) {
      return ctx.badRequest('此 Email 已被使用');
    }

    // Get authenticated role
    const role = await strapi.db.query('plugin::users-permissions.role').findOne({
      where: { type: 'authenticated' },
    });

    // Create user (service handles password hashing)
    const userService = strapi.plugin('users-permissions').service('user') as any;
    const user = await userService.add({
      username: email,
      email,
      password,
      provider: 'local',
      confirmed: true,
      blocked: false,
      role: role?.id,
    });

    // Generate unique slug
    const baseSlug = (siteSlug || name)
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    let slug = baseSlug || 'site';
    let suffix = 1;
    while (true) {
      const existing = await strapi.db.query('api::merchant-site.merchant-site').findOne({
        where: { slug },
      });
      if (!existing) break;
      slug = `${baseSlug}-${suffix++}`;
    }

    // Create merchant
    const merchant = await strapi.documents('api::merchant.merchant').create({
      data: {
        name,
        contactEmail: email,
        owner: user.id,
      },
    });

    // Create merchant site
    const site = await strapi.documents('api::merchant-site.merchant-site').create({
      data: {
        title: siteName || `${name} 形象網站`,
        slug,
        merchant: merchant.documentId,
      },
    });

    return ctx.send({
      merchant: { id: merchant.id, documentId: merchant.documentId, name: merchant.name },
      site: { id: site.id, documentId: site.documentId, slug: site.slug },
      user: { id: user.id, email: user.email },
    });
  },

  // ── Merchant Page operations ─────────────────────────────────────────────

  async listMyPages(ctx) {
    const user = await getUserFromJwt(strapi, ctx);
    if (!user) return ctx.unauthorized();

    const site = await getMerchantSite(strapi, user.id);
    if (!site) return ctx.notFound('找不到商家或網站');

    const pages = await strapi.db.query('api::merchant-page.merchant-page').findMany({
      where: { site: { id: site.id } },
      populate: {
        sections: { populate: { material: { populate: ['Thumbnail'] }, images: true } },
        seo: true,
      },
      orderBy: { sortOrder: 'asc' },
    });
    return ctx.send({ data: pages });
  },

  async createMyPage(ctx) {
    const user = await getUserFromJwt(strapi, ctx);
    if (!user) return ctx.unauthorized();

    const site = await getMerchantSite(strapi, user.id);
    if (!site) return ctx.notFound('找不到商家或網站');

    const { title, slug, sortOrder } = ctx.request.body as {
      title: string; slug?: string; sortOrder?: number;
    };
    if (!title) return ctx.badRequest('title 為必填');

    const autoSlug = (slug || title)
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');

    const page = await strapi.documents('api::merchant-page.merchant-page').create({
      data: {
        title,
        slug: autoSlug,
        sortOrder: sortOrder ?? 0,
        site: site.documentId,
        sections: [],
        publishedAt: new Date().toISOString(),
      } as any,
    });
    return ctx.send({ data: page });
  },

  async updateMyPage(ctx) {
    const user = await getUserFromJwt(strapi, ctx);
    if (!user) return ctx.unauthorized();

    const site = await getMerchantSite(strapi, user.id);
    if (!site) return ctx.notFound('找不到商家或網站');

    const { documentId } = ctx.params as { documentId: string };
    const existing = await strapi.db.query('api::merchant-page.merchant-page').findOne({
      where: { documentId },
      populate: { site: true },
    }) as { site?: { id: number } } | null;

    if (!existing) return ctx.notFound('頁面不存在');
    if (existing.site?.id !== site.id) return ctx.forbidden('無權限編輯此頁面');

    const { sections, seo, sortOrder, title, slug } = ctx.request.body as {
      sections?: unknown[];
      seo?: { metaTitle?: string; metaDescription?: string };
      sortOrder?: number;
      title?: string;
      slug?: string;
    };

    const updated = await strapi.documents('api::merchant-page.merchant-page').update({
      documentId,
      data: {
        ...(sections !== undefined ? { sections } : {}),
        ...(seo !== undefined ? {
          seo: { metaTitle: seo.metaTitle ?? '', metaDescription: seo.metaDescription ?? '' },
        } : {}),
        ...(sortOrder !== undefined ? { sortOrder } : {}),
        ...(title !== undefined ? { title } : {}),
        ...(slug !== undefined ? { slug } : {}),
        publishedAt: new Date().toISOString(),
      } as any,
    });
    return ctx.send({ data: updated });
  },

  async deleteMyPage(ctx) {
    const user = await getUserFromJwt(strapi, ctx);
    if (!user) return ctx.unauthorized();

    const site = await getMerchantSite(strapi, user.id);
    if (!site) return ctx.notFound('找不到商家或網站');

    const { documentId } = ctx.params as { documentId: string };
    const existing = await strapi.db.query('api::merchant-page.merchant-page').findOne({
      where: { documentId },
      populate: { site: true },
    }) as { site?: { id: number } } | null;

    if (!existing) return ctx.notFound('頁面不存在');
    if (existing.site?.id !== site.id) return ctx.forbidden('無權限刪除此頁面');

    await strapi.documents('api::merchant-page.merchant-page').delete({ documentId });
    return ctx.send({ data: { documentId } });
  },

  async adminList(ctx) {
    const adminSecret = process.env.ADMIN_API_SECRET;
    if (!adminSecret || ctx.request.headers['authorization'] !== `Bearer ${adminSecret}`) {
      return ctx.unauthorized('Unauthorized');
    }

    const merchants = await strapi.documents('api::merchant.merchant').findMany({
      populate: ['logo', 'site'],
    });

    return ctx.send({ data: merchants });
  },

}));
