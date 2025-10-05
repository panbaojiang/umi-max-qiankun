// 运行时配置
import dynamicRoutes from '@/routes';
import { Outlet, history } from '@umijs/max';
import { getCookies, getCurrentUser } from '@witok/core';

// 存储从主应用传递的 props
let qiankunProps: QiankunProps = {};
// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{
  buttonAuthConfig: ButtonAuthConfig;
}> {
  return {
    buttonAuthConfig: qiankunProps.buttonAuthConfig || {},
  };
}
// export function render(oldRender: () => void) {
//   // 如果是微前端环境，自动添加 basename
//   if (window.__POWERED_BY_QIANKUN__) {
//     oldRender();
//   }
// }

export function patchClientRoutes({ routes }: { routes: any[] }) {
  if (routes && Array.isArray(routes)) {
    routes.splice(0, routes.length, ...dynamicRoutes);
  }
}
export const qiankun = {
  // 应用加载之前
  async bootstrap() {},
  // 应用 render 之前触发
  async mount(props: QiankunProps) {
    // 存储从主应用传递的 props
    qiankunProps = props;
  },
  // 应用卸载之后触发
  async unmount(props: QiankunProps) {
    qiankunProps = {};
    console.log('system---unmount', props);
  },
};
