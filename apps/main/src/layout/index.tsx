// src/layouts/CustomLayout.tsx
import {
  ProLayout,
  ProBreadcrumb,
  SettingDrawer,
  PageContainer,
} from '@ant-design/pro-components';
import { Outlet, useLocation } from '@umijs/max';
import { AvatarDropdown, AvatarName, Bookmark ,AuthRoute} from './components';
import { useLayoutState, useMenuData, useLayoutSettings } from './hooks';
import './index.less';
import { Flex } from 'antd';
const CustomLayout: React.FC = () => {
  const location = useLocation();

  // 使用自定义 hooks 分离业务逻辑
  const { collapsed, setCollapsed } = useLayoutState();

  const {
    menuConfig,
    menuItemRender,
    tabActiveKey,
    tabList,
    switchTab,
    removeTab,
  } = useMenuData();
  const {
    isDev,
    avatarProps,
    waterMarkProps,
    contentStyle,
    handleSettingChange,
    currentSettings,
  } = useLayoutSettings();

  return (
    <ProLayout
      title='Witok Admin'
      logo='/logo.svg'
      collapsed={collapsed}
      onCollapse={setCollapsed}
      headerContentRender={() => {
        return (
          <Flex align='center' gap={10}>
           <Bookmark />
          </Flex>
        );
      }}
      actionsRender={() => {
        return <div> Hello</div>;
      }}
      avatarProps={{
        ...avatarProps,
        title: <AvatarName />,
        render: (_, avatarChildren) => {
          return <AvatarDropdown>{avatarChildren}</AvatarDropdown>;
        },
      }}
      waterMarkProps={waterMarkProps}
      menu={menuConfig}
      menuHeaderRender={undefined}
      menuItemRender={menuItemRender}
      contentStyle={contentStyle}
      {...currentSettings}
    >
      <PageContainer
        ghost
        title={false}
        // breadcrumbRender={false}
        // tabActiveKey={tabActiveKey}
        // onTabChange={switchTab}
        // tabList={tabList}
        // tabProps={{
        //   type: 'editable-card',
        //   hideAdd: true,
        //   onEdit: e => removeTab(e as string),
        // }}
      >
        {/* <ProBreadcrumb /> */}
        <AuthRoute accessKey={location.pathname}>
          <Outlet />
        </AuthRoute>
      </PageContainer>

      {isDev && (
        <SettingDrawer
          disableUrlParams
          enableDarkTheme
          settings={currentSettings as any}
          onSettingChange={handleSettingChange}
        />
      )}
    </ProLayout>
  );
};

export default CustomLayout;
