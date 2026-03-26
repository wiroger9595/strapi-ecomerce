import { factories } from '@strapi/strapi';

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
