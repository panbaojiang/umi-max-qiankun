import './index.less';
import defaultSettings from '../config/defaultSettings';
import { getCookies, getCurrentUser } from '@witok/core';

import { history } from '@umijs/max';
import { TOKEN } from '@/constants';
import userAccount from '@/services/user';
import { initMenus } from '@/utils/initMenu';
import { checkAutoLogin } from '@/utils';
import { MicroAppConfig, MenuItem, RouteConfig } from '@/types/microApp';
// 运行时配置
// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{
  currentUser?: API.CurrentUser; //存储用户信息
  settings?: typeof defaultSettings; //存储设置配置
  serverMenus?: MenuItem[]; //存储菜单配置
  clientRoutes?: RouteConfig[]; //存储路由配置
  microApps?: MicroAppConfig[]; //存储微应用配置
  accessConfig?: Record<string, string[]>; //存储权限配置
  buttonAuthConfig?: Record<string, Record<string, Record<string, boolean>>>; //存储按钮权限配置
}> {
  // 首先检查是否有token
  let token = getCookies(TOKEN);
  if (!token) {
    return {
      currentUser: undefined,
      settings: defaultSettings,
      serverMenus: [],
      clientRoutes: [],
      microApps: [],
      accessConfig: {},
      buttonAuthConfig: {},
    };
  }
  const currentUser = getCurrentUser() || {
    name: 'Serati Ma',
    avatar:
      'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png',
    userid: '00000001',
  };

  // 拉取菜单和微应用配置
  const { data: menuData } = await userAccount.getSystemMenus();
  const {
    microApps,
    clientRoutes,
    serverMenus,
    accessConfig,
    buttonAuthConfig,
  } = initMenus(menuData || []);

  return {
    currentUser,
    settings: defaultSettings,
    serverMenus,
    clientRoutes,
    accessConfig,
    buttonAuthConfig,
    microApps, // 存储微应用配置到全局状态
  };
}
export function render(oldRender: any) {
  /** 登录拦截 */
  const token = getCookies(TOKEN);

  // 如果没有token，尝试自动登录
  if (!token) {
    const autoLoginSuccess = checkAutoLogin();
    if (!autoLoginSuccess) {
      history.push('/login');
    }
  }
  oldRender();
}
// 动态注入子应用路由
export async function patchClientRoutes({ routes }: any) {
  const { clientRoutes } = await getInitialState(); // 从全局状态获取
  console.log('🚀 ~ patchClientRoutes ~ clientRoutes:', clientRoutes);
  if (!clientRoutes?.length) return;

  // 在根 layout 下追加微应用 / 动态菜单路由
  try {
    const root = routes.find((r: any) => r.mainRoute);
    if (root && Array.isArray(root.routes)) {
      // 避免重复注入
      const exists = new Set((root.routes || []).map((r: any) => r.path));
      clientRoutes.forEach((r: any) => {
        if (!exists.has(r.path)) {
          // 为微应用路由添加正确的 element
          root.routes.push(r);
        }
      });
    }
  } catch (e) {
    console.warn(' patchClientRoutes error:', e);
  }
}

/**
 * 获取微应用列表的异步函数
 */
const fetchMicroApps = async (): Promise<MicroAppConfig[]> => {
  const { microApps = [], buttonAuthConfig } = await getInitialState();
  return microApps.map((app: MicroAppConfig) => ({
    ...app,
    props: {
      buttonAuthConfig: buttonAuthConfig?.[app.name] || {},
    },
  }));
};

// Qiankun 配置
export const qiankun = fetchMicroApps().then(apps => {
  return {
    apps,
    lifeCycles: {
      beforeLoad: (app: MicroAppConfig) => {
        console.log('🚀 ~ qiankun ~ beforeLoad:', apps, app.name);
      },
      afterMount: (app: MicroAppConfig) => {
        console.log('🚀 ~ qiankun ~ afterMount:', app.name);
      },
    },
    sandbox: true,
    prefetch: false,
  };
});
