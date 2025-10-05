import { defineConfig } from '@umijs/max';
import path from 'path';

export default defineConfig({
  base: '/system',
  access: {},
  model: {},
  initialState: {},
  request: {},
  fastRefresh: true,
  qiankun: {
    slave: {},
  },
  hash: true,
  layout: false,
  antd: {
    configProvider: {
     prefixCls: 'system',
    },
  },
  // 配置路径映射
  alias: {
    '@witok/core': path.resolve(__dirname, '../../../packages/core/dist'),
    '@witok/server': path.resolve(__dirname, '../../../packages/server/dist'),
  },
  npmClient: 'pnpm',
});
