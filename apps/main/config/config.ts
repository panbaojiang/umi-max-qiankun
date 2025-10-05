import { defineConfig } from '@umijs/max';
import path from 'path';
import { routes } from './routes';

export default defineConfig({
  publicPath: '/',
  access: {},
  model: {},
  initialState: {},
  request: {},
  hash: true,
  qiankun: {
    master: {},
  },
  dva: {
    immer: {},
    skipModelValidate: true,
  },
  fastRefresh: true,
  // 配置路径映射
  alias: {
    '@witok/core': path.resolve(
      process.cwd(),
      'node_modules',
      '@witok/core/dist'
    ),
    '@witok/server': path.resolve(
      process.cwd(),
      'node_modules',
      '@witok/server/dist'
    ),
    '@witok/components': path.resolve(
      process.cwd(),
      'node_modules',
      '@witok/components/dist'
    ),
  },

  antd: {
    // 使用最新版本的antd，Ant Design 5.x默认支持按需加载
    configProvider: {
      theme: {
        cssVar: true,
        token: {
          fontFamily: 'AlibabaSans, sans-serif',
        },
      },
    },
  },

  routes,

  npmClient: 'pnpm',
});
