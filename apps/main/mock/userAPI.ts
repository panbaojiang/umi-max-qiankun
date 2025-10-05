const users = [
  { id: 0, name: 'Umi', nickName: 'U', gender: 'MALE' },
  { id: 1, name: 'Fish', nickName: 'B', gender: 'FEMALE' },
];

export default {
  'GET /api/v1/queryUserList': (req: any, res: any) => {
    res.json({
      success: true,
      data: { list: users },
      errorCode: 0,
    });
  },
  // 模拟返回 system 子应用的权限菜单（含路由与按钮权限）
  'GET /api/system/menus': (req: any, res: any) => {
    // 这里可根据登录用户或租户等信息定制返回
    const data = [
      {
        id: 'system',
        name: '系统管理',
        icon: 'SettingOutlined',
        path: '/system/*',
        microApp: 'system',
        menuType: 'directory',
        order: 10,
        access: ['system:view'],
        buttonAuth: [],
        hideInMenu: false,
        children: [
          {
            id: 'system-access',
            name: '权限演示',
            icon: 'SafetyOutlined',
            path: '/system/access',
            menuType: 'menu',
            order: 11,
            access: ['system:access:view'],
            buttonAuth: ['btn:add', 'btn:edit', 'btn:delete'],
            keepAlive: true,
            visible: true,
            hideInMenu: false,
          },
          {
            id: 'system-table',
            name: 'CRUD 示例',
            icon: 'TableOutlined',
            path: '/system/table',
            menuType: 'menu',
            order: 12,
            access: ['system:table:view'],
            buttonAuth: [
              'btn:create',
              'btn:update',
              'btn:remove',
              'btn:export',
            ],
            keepAlive: false,
            visible: true,
            hideInMenu: false,
          },
        ],
      },
    ];

    res.json({
      success: true,
      data,
      errorCode: 0,
    });
  },
  'PUT /api/v1/user/': (req: any, res: any) => {
    res.json({
      success: true,
      errorCode: 0,
    });
  },
};
