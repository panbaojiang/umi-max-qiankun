import {
  removeCookies,
  getLocal,
  setCookies,
  setCurrentUser,
  clearLocal,
  clearSession,
  removeLocal,
} from '@witok/core';
import { TOKEN } from '@/constants';

/**
 * 检查自动登录
 * @returns {boolean} 是否自动登录成功
 */
export const checkAutoLogin = (): boolean => {
  try {
    const autoLoginData = getLocal('autoLoginData');

    if (!autoLoginData || !autoLoginData.autoLogin) {
      return false;
    }

    // 检查是否过期
    if (Date.now() > autoLoginData.expireTime) {
      console.log('自动登录已过期，清除数据');
      clearLocal();
      clearSession();
      removeCookies(TOKEN);
      return false;
    }

    // 设置token和用户信息
    setCookies(TOKEN, autoLoginData.token);
    setCurrentUser(autoLoginData.userInfo);

    console.log('自动登录成功');
    return true;
  } catch (error) {
    console.error('自动登录检查失败:', error);
    // 清除可能损坏的数据
    removeLocal('autoLoginData');
    return false;
  }
};
