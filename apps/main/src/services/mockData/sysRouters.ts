export default [
  {
    id: '4',
    name: '系统管理',
    icon: 'SettingOutlined',
    path: '/system/*',
    microApp: 'system',
    entry: '//localhost:8001',
    order: 3,
    // 菜单隐藏属性：true表示在菜单中隐藏，false或不设置表示显示
    hideInMenu: false,
    access: true,
    buttonAuth: {},
    children: [
      {
        id: 'system-access',
        name: '权限演示',
        icon: '',
        path: '/system/access',
        order: 302,
        access: false,
        buttonAuth: {},
        // 菜单隐藏属性：true表示在菜单中隐藏，false或不设置表示显示
        hideInMenu: false,
      },
      {
        id: 'system-table',
        name: 'CRUD 示例',
        icon: '',
        path: '/system/table',
        order: 301,
        access: true,
        buttonAuth: {
          create:true,
          update:true,
          remove:true,
          export:true,
        },
        hideInMenu: false,
      },
    ],
  },
];
