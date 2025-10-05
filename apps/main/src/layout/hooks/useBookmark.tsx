// src/hooks/useBookmark.ts
import { useState, useMemo, useCallback } from 'react';
import { useSessionStorageState } from 'ahooks';
import { history } from '@umijs/max';
import { useModel } from '@umijs/max';
import type { DraggableTagItem } from '@witok/components';

export interface BookmarkItem {
  key: string;
  label: string;
  closable: boolean;
  moduleName?: string;
}

export interface BookmarkTab {
  key: string;
  label: string;
}
export const useBookmark = () => {
  const { initialState } = useModel('@@initialState');
  const { serverMenus = [] } = initialState || {};
  const [open, setOpen] = useState(false);
  const [activeTabKey, setActiveTabKey] = useState('/system');
  const [bookmarkList, setBookmarkList] = useSessionStorageState<
    BookmarkItem[]
  >('bookmarkList', { defaultValue: [] });

  // 获取所有菜单项（包括子菜单）
  const getAllMenuItems = useCallback(
    (menus: APP.MenuItem[], moduleName?: string) => {
      const items: (BookmarkItem & { moduleName?: string })[] = [];

      menus.forEach(menu => {
        if (menu.path && !menu.hideInMenu) {
          const bookmarkItem = bookmarkList?.find(b => b.key === menu.path);
          items.push({
            key: menu.path,
            label: menu.name,
            closable: bookmarkItem?.closable || false,
            moduleName: bookmarkItem?.moduleName || moduleName,
          });
        }
        if (menu.children) {
          items.push(...getAllMenuItems(menu.children, menu.name));
        }
      });

      return items;
    },
    [bookmarkList]
  );

  // 菜单配置用于 Tabs（只显示有子菜单的模块，排除首页）
  const bookmarkMenuConfig = useMemo<BookmarkTab[]>(() => {
    return serverMenus
      .filter(module => module.children && module.children.length > 0)
      .map(module => ({
        key: module.path,
        label: module.name,
      }));
  }, [serverMenus]);

  // 按模块分组的菜单项
  const tagByTabKey = useMemo<
    Record<string, (BookmarkItem & { moduleName?: string })[]>
  >(() => {
    const result: Record<string, (BookmarkItem & { moduleName?: string })[]> =
      {};

    serverMenus.forEach(module => {
      if (module.children && module.children.length > 0) {
        result[module.path] = getAllMenuItems(module.children, module.name);
      }
    });

    return result;
  }, [serverMenus, getAllMenuItems]);

  // 切换收藏状态
  const toggleBookmark = useCallback(
    (item: BookmarkItem) => {
      setBookmarkList(prev => {
        const isBookmarked = prev?.some(b => b.key === item.key) ?? false;

        if (isBookmarked) {
          return (prev || []).filter(b => b.key !== item.key);
        }

        // 查找模块名称
        const moduleName =
          Object.entries(tagByTabKey).find(([_, items]) =>
            items.some(i => i.key === item.key)
          )?.[1][0]?.moduleName || '未知模块';

        return [
          ...(prev || []),
          {
            ...item,
            closable: true,
            moduleName,
          },
        ];
      });
    },
    [setBookmarkList, tagByTabKey]
  );

  // 检查是否已收藏
  const isBookmarked = useCallback(
    (key: string) => {
      return bookmarkList?.some(b => b.key === key) ?? false;
    },
    [bookmarkList]
  );

  // 导航到页面
  const navigateToPage = useCallback((path: string) => {
    history.push(path);
  }, []);

  // 从收藏夹移除
  const removeFromBookmark = useCallback(
    (key: string) => {
      setBookmarkList(prev => (prev || []).filter(b => b.key !== key));
    },
    [setBookmarkList]
  );

  // 更新收藏夹顺序
  const updateBookmarkOrder = useCallback(
    (newOrder: BookmarkItem[]) => {
      setBookmarkList(newOrder);
    },
    [setBookmarkList]
  );

  // 将 BookmarkItem 转换为 DraggableTagItem
  const convertToDraggableItems = useCallback(
    (items: BookmarkItem[]): DraggableTagItem[] => {
      return items.map(item => ({
        id: item.key,
        text: item.label,
        ...item, // 保留原始属性
      }));
    },
    []
  );

  // 处理拖拽排序
  const handleBookmarkOrderChange = useCallback(
    (newItems: DraggableTagItem[]) => {
      // 将 DraggableTagItem 转换回 BookmarkItem
      const newBookmarkOrder: BookmarkItem[] = newItems.map(item => ({
        key: item.id as string,
        label: item.text,
        closable: item.closable || false,
        moduleName: item.moduleName,
      }));

      // 更新收藏夹顺序
      updateBookmarkOrder(newBookmarkOrder);
    },
    [updateBookmarkOrder]
  );

  return {
    bookmarkMenuConfig,
    bookmarkList: bookmarkList || [],
    toggleBookmark,
    navigateToPage,
    open,
    setOpen,
    activeTabKey,
    setActiveTabKey,
    tagByTabKey,
    isBookmarked,
    removeFromBookmark,
    updateBookmarkOrder,
    convertToDraggableItems,
    handleBookmarkOrderChange,
  };
};
