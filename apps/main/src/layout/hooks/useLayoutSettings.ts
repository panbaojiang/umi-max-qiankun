import { useModel } from '@umijs/max';
import { useMemo } from 'react';

/**
 * 布局设置 hook
 * 处理布局相关的设置和配置
 */
export const useLayoutSettings = () => {
  const { initialState, setInitialState } = useModel('@@initialState');
  const isDev = process.env.NODE_ENV === 'development';

  // 用户头像配置
  const avatarProps = useMemo(() => {
    return {
      src: initialState?.currentUser?.avatar,
      title: initialState?.currentUser?.name,
    };
  }, [initialState?.currentUser?.avatar, initialState?.currentUser?.name]);

  // 水印配置
  const waterMarkProps = useMemo(() => {
    return {
      content: initialState?.currentUser?.name,
    };
  }, [initialState?.currentUser?.name]);

  // 内容样式配置
  const contentStyle = useMemo(() => {
    return {
      minHeight: 'calc(100vh - 150px)', // 视口高度 - Header 高度（默认 64px）
    };
  }, []);

  // 设置变更处理
  const handleSettingChange = (settings: any) => {
    setInitialState((preInitialState: any) => ({
      ...preInitialState,
      settings,
    }));
  };

  return {
    isDev,
    avatarProps,
    waterMarkProps,
    contentStyle,
    handleSettingChange,
    currentSettings: initialState?.settings,
  };
};
