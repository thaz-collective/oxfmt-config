import { defineConfig } from 'vite-plus';

import { oxfmtConfig } from './src/config';

// https://viteplus.dev/config/
export default defineConfig({
  // https://viteplus.dev/guide/commit-hooks
  // https://viteplus.dev/config/staged
  staged: {
    '*': 'vpr check:fix --no-error-on-unmatched-pattern',
  },

  // https://viteplus.dev/config/run
  // https://viteplus.dev/guide/run
  run: {
    cache: true,
  },

  resolve: {
    tsconfigPaths: true,
  },

  // https://viteplus.dev/config/pack
  // https://viteplus.dev/guide/pack
  pack: {
    dts: {
      tsc: {
        build: true,
      },
    },
    outputOptions: {
      preserveModules: true,
    },
    entry: {
      config: './src/config.ts',
    },
    exports: {
      customExports: {
        '.': {
          types: './dist/config.d.mts',
          import: './dist/config.mjs',
        },
      },
    },
  },

  // https://viteplus.dev/guide/check
  // https://viteplus.dev/config/fmt
  // https://viteplus.dev/guide/fmt
  fmt: oxfmtConfig,

  // https://viteplus.dev/guide/check
  // https://viteplus.dev/config/lint
  // https://viteplus.dev/guide/lint
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
