import { history, useLocation, useModel } from '@umijs/max';
import { useMemo, useState } from 'react';
import { useSessionStorageState } from 'ahooks';

/**
 * 菜单数据处理 hook
 * 负责菜单数据的获取、处理和渲染逻辑
 */
export const useMenuData = () => {
  const { initialState } = useModel('@@initialState');
  const location = useLocation();
  const [tabActiveKey, setTabActiveKey] = useState(location.pathname);
  const [tabList, setTabList] = useSessionStorageState<
    Array<{ tab: string; key: string; closable?: boolean }>
  >('tabList', {
    defaultValue: [{ tab: '首页', key: '/home', closable: false }],
  });
  // 获取菜单配置
  const menuConfig = useMemo(() => {
    return {
      // 使用动态菜单数据
      request: async () => {
        // 获取动态菜单数据
        const dynamicMenus = initialState?.serverMenus;
        console.log('🍞 动态菜单数据:', dynamicMenus);
        return dynamicMenus || [];
      },
    };
  }, []);

  // 菜单项渲染逻辑
  const menuItemRender = (item: any, dom: React.ReactNode) => (
    <div
      onClick={() => {
        if (item.path) {
          history.push(item.path);
          setTabActiveKey(item.path);
          // 检查是否已存在相同的标签页，避免重复添加
          const existingTab = tabList.find(tab => tab.key === item.path);
          if (!existingTab) {
            setTabList([...tabList, { tab: item.name, key: item.path }]);
          }
        }
      }}
    >
      {dom}
    </div>
  );
  // 切换标签页方法
  const switchTab = (key: string) => {
    setTabActiveKey(key);
    history.push(key);
  };

  const removeTab = (key: string) => {
    const newTabList = tabList.filter(tab => tab.key !== key);
    setTabList(newTabList);

    // 如果删除的是当前激活的标签页，需要切换到前一个标签页
    if (key === tabActiveKey) {
      // 找到当前删除标签页的索引
      const currentIndex = tabList.findIndex(tab => tab.key === key);
      // 切换到前一个标签页，如果没有前一个则切换到后一个
      const targetIndex = currentIndex > 0 ? currentIndex - 1 : 0;
      const targetTab = newTabList[targetIndex];
      if (targetTab) {
        switchTab(targetTab.key);
      }
    }
  };
  return {
    menuConfig,
    menuItemRender,
    tabActiveKey,
    setTabActiveKey,
    tabList,
    setTabList,
    switchTab,
    removeTab,
  };
};
