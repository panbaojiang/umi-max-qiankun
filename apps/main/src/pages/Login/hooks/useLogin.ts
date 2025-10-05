import { message } from 'antd';
import { useState } from 'react';
import { TOKEN } from '@/constants';
// import request from '@/api'
import {
  passwordEncryption,
  encrypt,
  decrypt,
  setLocal,
  removeLocal,
  setCookies,
  setCurrentUser,
} from '@witok/core';
// import getMenu from '@/routes/routerConfig'
// import store from '@/redux/store'
import type { LoginParams, AutoLoginData } from '../type';

const useLogin = () => {
  const [loading, setLoading] = useState<boolean>(false);

  // 确认登录
  const handleSubmit = async (values: LoginParams) => {
    setLoading(true);
    try {
      // 登录
      // const msg = await login({ ...values, type: 'account' });
      const { userInfo, status, token } = {
        status: 'ok',
        userInfo: {
          name: 'Serati Ma',
          avatar:
            'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png',
        },
        token: '1234567890',
      };
      if (status === 'ok') {
        message.success('登录成功！');
        setLoading(false);
        // 设置token和用户信息
        setCookies(TOKEN, token);
        setCurrentUser(userInfo);

        // 如果勾选了自动登录，保存30天的登录信息
        if (values.autoLogin) {
          const autoLoginData: AutoLoginData = {
            autoLogin: true,
            token,
            userInfo,
            expireTime: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30天后过期
          };
          setLocal('autoLoginData', autoLoginData);
          console.log('已保存自动登录信息，有效期30天');
        } else {
          // 如果取消自动登录，清除之前的自动登录数据
          removeLocal('autoLoginData');
        }

        const urlParams = new URL(window.location.href).searchParams;
        window.location.href = urlParams.get('redirect') || '/';
        return;
      }
      // 如果失败去设置用户错误信息
      // setUserLoginState(msg);
    } catch (error) {
      console.log(error);
      message.error('登录失败，请重试！');
    }
  };

  return {
    loading,
    handleSubmit,
  };
};
export default useLogin;
