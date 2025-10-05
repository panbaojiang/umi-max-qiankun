declare namespace APP {
  /**
   * 微应用配置接口
   * @description 用于配置微前端子应用的基本信息
   * @param name: 微应用名称，用于唯一标识
   * @param entry: 微应用入口地址，支持相对路径或绝对URL
   * @param props: 传递给微应用的props（可选）
   */
  type MicroAppConfig = {
    name: string;
    entry: string;
    props?: Record<string, unknown>; // 传递给微应用的props（可选）
  };
  /**
   * 菜单类型
   * @description 用于配置菜单的基本信息
   * @param path: 菜单路径
   * @param name: 菜单显示名称
   * @param icon: 菜单图标（可以是图标名称或React节点）
   * @param access: 权限控制，数组格式的权限列表
   * @param children: 子菜单项
   * @param microApp: 关联的微应用名称
   * @param entry: 微应用入口地址
   * @param hideInMenu: 是否在菜单中隐藏
   * @param order: 排序权重，数值越小越靠前
   * @param buttonAuth: 按钮权限配置，key为按钮标识，value为是否启用
   */
  type MenuItem = {
    path: string;
    name: string;
    icon?: string | React.ReactNode; // 菜单图标（可以是图标名称或React节点）
    access?: string[];
    children?: MenuItem[];
    microApp?: string;
    entry?: string;
    hideInMenu?: boolean;
    order?: number;
    buttonAuth?: Record<string, boolean>;
  };
  /**
   * 路由配置接口
   * @description 用于配置路由的基本信息
   * @param path: 路由路径
   * @param name: 路由显示名称
   * @param title: 路由标题
   * @param element: 路由对应的React组件
   * @param exact: 是否精确匹配
   * @param routes: 路由配置数组（UmiJS格式）
   */
  type RouteConfig = {
    path: string;
    name?: string;
    title?: string;
    element?: React.ReactNode;
    exact?: boolean;
    routes?: RouteConfig[];
  };
  /**
   * 权限配置接口
   * @description 用于配置权限的基本信息
   * @param path: 权限路径
   * @param access: 权限列表
   */
  type AccessConfig = {
    [path: string]: string[];
  };

  /**
   * 按钮权限配置接口
   * @description 用于配置按钮权限的基本信息
   * @param microApp: 微应用名称
   * @param path: 按钮权限路径
   * @param buttonAuth: 按钮权限配置，key为按钮标识，value为是否启用
   */
  type ButtonAuthConfig = {
    [microApp: string]: {
      [path: string]: Record<string, boolean>;
    };
  };
}
