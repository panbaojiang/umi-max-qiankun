import '@umijs/max/typings';

// 全局类型声明
declare global {
  interface Window {
    __POWERED_BY_QIANKUN__?: boolean;
  }

  // 按钮权限配置类型
  interface ButtonAuthConfig {
    [key: string]: Record<string, boolean>;
  }

  // Qiankun 微前端 Props 类型
  interface QiankunProps {
    container?: Element | string;
    buttonAuthConfig?: ButtonAuthConfig;
  }
}
