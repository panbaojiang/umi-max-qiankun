export default {
  files: [
    '/apps/main/src/**/*.{ts,tsx,less}',
    '/apps/system/src/**/*.{ts,tsx,less}',
    '/packages/core/src/**/*.{ts,tsx,less}',
    '/packages/server/src/**/*.{ts,tsx,less}',
    '/packages/components/src/**/*.{ts,tsx,less}',
    '!test/**/*',
  ],
  ignoreFiles: [
    '**/.umi/**/*',
    '**/.umi-production/**/*',
    '**/node_modules/**/*',
    '**/dist/**/*',
    '**/build/**/*',
  ],
  eslint: {
    config: {
      extends: ['@witok/eslint-config'],
    },
  },
  prettier: {
    config: '@witok/prettier-config',
  },
  stylelint: {
    config: {
      extends: ['@witok/stylelint-config'],
    },
  },
};
