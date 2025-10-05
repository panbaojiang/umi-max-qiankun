import loadable from '@loadable/component';
import React from 'react';
import type { TRoute } from '@/routes';

export default [
  {
    name: 'table',
    title: 'CRUD 示例',
    path: '/table',
    element: React.createElement(loadable(() => import('./index'))),
  },
] as TRoute[];
