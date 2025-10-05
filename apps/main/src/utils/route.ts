import { history } from '@umijs/max';

export const gotoPath = (path: string, state?: any) => {
  const currentPath = window.location.pathname;
  const targetPath = path;

  // 动态获取子应用的 basename（如 '/system'）

  // 判断是否跨应用跳转（子应用 → 主应用）
  const isCrossApp =
    currentPath.startsWith(`/system`) && !targetPath.startsWith(`/system`);
  if (isCrossApp) {
    // history.pushState( targetPath);
    // 跨应用跳转：使用 window.location.href（保留浏览器历史记录）
    history.push(targetPath, state ?? undefined);

    window.location.replace(targetPath);
  } else {
    // 同应用跳转：使用 history.push
    history.push(targetPath);
  }
};
