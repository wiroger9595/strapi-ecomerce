export default {
  routes: [
    {
      method: 'GET',
      path: '/merchant-profile',
      handler: 'merchant.getMyMerchant',
      config: { policies: [], middlewares: [] },
    },
    {
      method: 'GET',
      path: '/my-pages',
      handler: 'merchant.listMyPages',
      config: { auth: false, policies: [], middlewares: [] },
    },
    {
      method: 'POST',
      path: '/my-pages',
      handler: 'merchant.createMyPage',
      config: { auth: false, policies: [], middlewares: [] },
    },
    {
      method: 'PUT',
      path: '/my-pages/:documentId',
      handler: 'merchant.updateMyPage',
      config: { auth: false, policies: [], middlewares: [] },
    },
    {
      method: 'DELETE',
      path: '/my-pages/:documentId',
      handler: 'merchant.deleteMyPage',
      config: { auth: false, policies: [], middlewares: [] },
    },
    {
      method: 'POST',
      path: '/merchants/provision',
      handler: 'merchant.provision',
      config: { auth: false, policies: [], middlewares: [] },
    },
    {
      method: 'GET',
      path: '/merchants/admin-list',
      handler: 'merchant.adminList',
      config: { auth: false, policies: [], middlewares: [] },
    },
  ],
};
