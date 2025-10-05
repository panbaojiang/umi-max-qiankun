import { useState } from 'react';

/**
 * 管理布局状态的 hook
 * 包括侧边栏折叠状态等
 */
export const useLayoutState = () => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  return {
    collapsed,
    setCollapsed,
    toggleCollapsed,
  };
};
