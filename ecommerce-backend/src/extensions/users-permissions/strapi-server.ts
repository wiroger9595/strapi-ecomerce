export default (plugin: any) => {
  // Fix "Policy Failed" when Content Manager tries to load roles
  // for the `role` relation field on the User content type.
  const routes: any[] = plugin.routes?.['content-api']?.routes ?? [];

  routes.forEach((route: any) => {
    // Allow GET /roles and GET /roles/:id without plugin policy check
    // so Strapi admin Content Manager can populate the relation picker.
    if (
      route.method === 'GET' &&
      (route.path === '/roles' || route.path === '/roles/:id')
    ) {
      route.config = {
        ...route.config,
        policies: [],
      };
    }
  });

  return plugin;
};
