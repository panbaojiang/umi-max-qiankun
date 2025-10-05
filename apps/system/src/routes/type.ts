import type React from 'react';

export type TRoute = {
  keepAlive?: boolean;
  /** 名称，用于与菜单对应，点击菜单跳转对应路由 */
  name: string | string[];
  /** 路由配置地址 */
  path: string;
  /** tab标题 */
  title: string;
  /** React 元素 */
  element?: React.ReactElement;
};
