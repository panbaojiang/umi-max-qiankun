import * as modules from './modules';
import type { TRoute } from './type';

/** 当name是数组时，根据name生成多个路由 */
const createRouteByName = (routes: TRoute[]) => {
  const _routes: any = [];
  routes.forEach((route: TRoute) => {
    if (Array.isArray(route.name)) {
      const { title, path, element } = route;
      route.name.forEach(name => {
        _routes.push({
          name,
          title,
          path: `${path}/${name}`,
          element,
        });
      });
    } else {
      _routes.push(route);
    }
  });
  return _routes;
};

/** 路由配置信息 */
let modulesRoutes: TRoute[] = [];
Object.keys(modules).forEach((key: string) => {
  modulesRoutes = modulesRoutes.concat(
    createRouteByName((modules as any)[key])
  );
});

const routes = [...modulesRoutes];

export default routes as any[];

/**
 * 根据name获取匹配路由
 * @param name
 * @returns
 */
export const matchRouteByName = (name: string) => {
  return routes.find(route => {
    return 'name' in route && route.name === name;
  });
};

export type { TRoute } from './type';
