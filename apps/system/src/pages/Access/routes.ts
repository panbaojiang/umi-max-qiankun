import loadable from '@loadable/component';
import React from 'react';

import type { TRoute } from '@/routes';

export default [
  {
    name: 'access',
    title: '权限演示',
    path: '/access',
    element: React.createElement(loadable(() => import('./index'))),
  },
] as TRoute[];
