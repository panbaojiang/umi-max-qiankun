export default [
  {
    id: 'game',
    name: '游戏配置',
    icon: 'RedditOutlined',
    path: '/game/*',
    microApp: 'game',
    entry: '//localhost:8000',
    order: 2,
    // 菜单隐藏属性：true表示在菜单中隐藏，false或不设置表示显示
    hideInMenu: false,
    access: true,
    buttonAuth: [],
    children: [
      {
        id: 'game-access',
        name: '游戏列表',
        icon: '',
        path: '/game/access',
        order: 201,
        access: true,
        buttonAuth: ['btn:add', 'btn:edit', 'btn:delete'],
        hideInMenu: false,
      },
      {
        id: 'game-table',
        name: '游戏配置',
        icon: '',
        path: '/game/table',
        order: 202,
        access: true,
        buttonAuth: ['btn:create', 'btn:update', 'btn:remove', 'btn:export'],
        hideInMenu: true,
      },
    ],
  },
];
