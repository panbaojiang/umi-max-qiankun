import MenuIcon from '@/components/MenuIcon';
import React from 'react';
import { MicroApp } from '@umijs/max';
import { MenuItem, RouteConfig, MicroAppConfig } from '@/types/microApp';
const transformMenuData = (menuData: MenuItem[]): MenuItem[] => {
  return menuData.flatMap((item: MenuItem) => {
    const { icon, path, name, access, children, microApp, hideInMenu } = item;
    const menuItem: MenuItem = {
      path,
      name,
      access,
      hideInMenu,
    };

    // 只有存在 microApp 时才设置
    if (microApp) {
      menuItem.path = `/${microApp}`;
    }

    // 只有存在 icon 时才设置
    if (icon) {
      menuItem.icon = React.createElement(MenuIcon, { name: icon as string });
    }

    // 如果有子菜单，递归处理（子菜单需要排序）
    if (children && children.length > 0) {
      const sortedChildren = children.sort(
        (a: MenuItem, b: MenuItem) => (a.order || 0) - (b.order || 0)
      );
      menuItem.children = transformMenuData(sortedChildren);
    }
    if (access) {
      return [menuItem];
    }
    return [];
  });
};

// 转换路由数据为 UmiJS 路由配置格式
const transformRouteData = (menuData: MenuItem[]): RouteConfig[] => {
  return menuData.flatMap((item: MenuItem) => {
    const { path, name, microApp, children, entry, access } = item;

    const routeItem: RouteConfig = {
      path,
      name,
      exact: false,
    };

    // 微应用路由
    if (microApp && entry) {
      routeItem.element = React.createElement(MicroApp, { name: microApp });
    }

    // 处理子路由，保持层级关系
    if (children?.length) {
      const sortedChildren = children.sort(
        (a, b) => (a.order || 0) - (b.order || 0)
      );
      routeItem.routes = transformRouteData(sortedChildren);
    }
    if (access) {
      return [routeItem];
    }
    return [];
  });
};

// 获取微前端应用配置
const getMicroApps = (menuData: MenuItem[]): MicroAppConfig[] => {
  return menuData
    .filter((item: MenuItem) => !!item.microApp && !!item.entry && !!item.path)
    .map((item: MenuItem) => ({
      name: item.microApp!,
      entry: item.entry!,
    }));
};

// 获取权限配置
const getAccessConfig = (menuData: MenuItem[]) => {
  const accessMap: Record<string, string[]> = {};

  const extractAccess = (items: MenuItem[]) => {
    items.forEach((item: MenuItem) => {
      if (item.access) {
        accessMap[item.path] = item.access;
      }
      if (item.children && item.children.length > 0) {
        extractAccess(item.children);
      }
    });
  };

  extractAccess(menuData);
  return accessMap;
};

// 获取按子应用分类的按钮权限配置
const getButtonAuthConfig = (menuData: MenuItem[]) => {
  const microAppButtonAuthMap: Record<
    string,
    Record<string, Record<string, boolean>>
  > = {};

  const extractButtonAuthByMicroApp = (
    items: MenuItem[],
    parentMicroApp?: string
  ) => {
    items.forEach((item: MenuItem) => {
      const currentMicroApp = item.microApp || parentMicroApp;

      // 只支持对象格式的按钮权限数据
      if (item.buttonAuth && Object.keys(item.buttonAuth).length > 0) {
        if (!microAppButtonAuthMap[currentMicroApp!]) {
          microAppButtonAuthMap[currentMicroApp!] = {};
        }
        microAppButtonAuthMap[currentMicroApp!][item.path] = item.buttonAuth;
      }

      if (item.children && item.children.length > 0) {
        extractButtonAuthByMicroApp(item.children, currentMicroApp);
      }
    });
  };

  extractButtonAuthByMicroApp(menuData);
  return microAppButtonAuthMap;
};

// 整合所有菜单处理函数，避免重复处理相同数据
const initMenus = (menuData: MenuItem[]) => {
  const sortedMenuData = menuData.sort(
    (a: MenuItem, b: MenuItem) => (a.order || 0) - (b.order || 0)
  );

  return {
    microApps: getMicroApps(sortedMenuData),
    clientRoutes: transformRouteData(sortedMenuData),
    serverMenus: transformMenuData(sortedMenuData),
    accessConfig: getAccessConfig(sortedMenuData),
    buttonAuthConfig: getButtonAuthConfig(sortedMenuData),
  };
};

export {
  getMicroApps,
  transformMenuData,
  transformRouteData,
  getAccessConfig,
  getButtonAuthConfig,
  initMenus,
};
