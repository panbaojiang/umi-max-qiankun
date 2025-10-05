import { LockOutlined, UserOutlined } from '@ant-design/icons';
import {
  LoginFormPage,
  ProConfigProvider,
  ProFormCheckbox,
  ProFormText,
} from '@ant-design/pro-components';
import { theme, Typography, Spin } from 'antd';
import './styles/index.less';

import useLogin from './hooks/useLogin';
import type { LoginParams } from './type';
const Login = () => {
  const { token } = theme.useToken();
  const { handleSubmit, loading } = useLogin();
  return (
    <Spin spinning={loading} tip='登录中...' size='large'>
      <div
        style={{
          backgroundColor: 'white',
          height: '100vh',
        }}
      >
        <LoginFormPage
          logo='https://github.githubassets.com/favicons/favicon.png'
          backgroundVideoUrl='https://gw.alipayobjects.com/v/huamei_gcee1x/afts/video/jXRBRK_VAwoAAAAAAAAAAAAAK4eUAQBr'
          title='Witok-Admin'
          containerStyle={{
            backgroundColor: 'rgba(0, 0, 0,0.5)',
            backdropFilter: 'blur(4px)',
          }}
          subTitle='witok-后台管理系统重构模版'
          onFinish={async values => {
            await handleSubmit(values as LoginParams);
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Typography.Title
              level={5}
              style={{ color: token.colorText, margin: 0 }}
            >
              账号密码登录
            </Typography.Title>
          </div>
          <ProFormText
            name='username'
            fieldProps={{
              size: 'large',
              prefix: (
                <UserOutlined
                  style={{
                    color: token.colorText,
                  }}
                  className={'prefixIcon'}
                />
              ),
            }}
            placeholder={'用户名: '}
            rules={[
              {
                required: true,
                message: '请输入用户名!',
              },
            ]}
          />
          <ProFormText.Password
            name='password'
            fieldProps={{
              size: 'large',
              prefix: (
                <LockOutlined
                  style={{
                    color: token.colorText,
                  }}
                  className={'prefixIcon'}
                />
              ),
            }}
            placeholder={'密码: '}
            rules={[
              {
                required: true,
                message: '请输入密码！',
              },
            ]}
          />
          <div
            style={{
              marginBlockEnd: 24,
            }}
          >
            <ProFormCheckbox noStyle name='autoLogin'>
              自动登录
            </ProFormCheckbox>
            <a
              style={{
                float: 'right',
              }}
            >
              忘记密码
            </a>
          </div>
        </LoginFormPage>
      </div>
    </Spin>
  );
};

export default () => {
  return (
    <ProConfigProvider dark>
      <Login />
    </ProConfigProvider>
  );
};
