export default {
  routes: [
    {
      method: 'GET',
      path: '/merchant-profile',
      handler: 'merchant.getMyMerchant',
      config: { policies: [], middlewares: [] },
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
