export const routes = [
  {
    path: '/',
    exact: false,
    component: '@/layout',
    mainRoute: true,
    routes: [
      // 移除自动重定向，让权限检查处理根路径重定向
      {
        path: '/',
        redirect: '/home',
      },
      {
        exact: true,
        path: '/home',
        name: '首页 - Witok Admin',
        component: './Home',
      },
      // {
      //   path: '/system/*',
      //   name: '系统管理',
      //   microApp: 'system',
      // },
    ],
  },
  {
    exact: true,
    name: '登录',
    path: '/login',
    layout: false,
    component: './Login',
  },
  {
    exact: true,
    name: '404 - 页面未找到',
    path: '/*',
    component: './Error404',
    keepAlive: false,
  },
];
