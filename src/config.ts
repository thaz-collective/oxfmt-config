import type { CustomGroupItemConfig, OxfmtConfig } from 'oxfmt';

/**
 * Import-sorting pattern group for the `oxfmt` package.
 */
export const oxFmtConfigPatterns = {
  elementNamePattern: ['oxfmt'],
  groupName: 'oxfmt',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for `oxlint` and `oxlint-tsgolint`.
 */
export const oxLintConfigPatterns = {
  elementNamePattern: ['oxlint', 'oxlint-tsgolint'],
  groupName: 'oxlint',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for bundler packages (tsdown, rolldown, rollup).
 */
export const bundlingConfigPatterns = {
  elementNamePattern: [
    'tsdown',
    'tsdown/**',
    'rolldown',
    'rolldown/**',
    'rolldown-**',
    '**-rolldown',
    '**/rolldown',
    'rollup',
    'rollup/**',
    'rollup-**',
    '**-rollup',
    '**/rollup',
  ],
  groupName: 'bundling',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for Vite+ and related packages
 */
export const vitePlusConfigPatterns = {
  elementNamePattern: ['vite-plus', 'vite-plus/**', 'vite-plus-**'],
  groupName: 'vite-plus',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for Vite and related packages
 */
export const viteConfigPatterns = {
  elementNamePattern: ['vite', 'vite/**', 'vite-**', '**-vite', '**/vite', '@vite/**', '@vitejs/**'],
  groupName: 'vite',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for Vitest and related packages
 */
export const vitestConfigPatterns = {
  elementNamePattern: ['vitest', 'vitest/**', 'vitest-**', '**-vitest', '**/vitest', '@vitest/**', '@vitestjs/**'],
  groupName: 'vitest',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for `react` and `react-dom`.
 */
export const reactConfigPatterns = {
  elementNamePattern: ['react', 'react/**', 'react-dom', 'react-dom/**'],
  groupName: 'react',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for `@tanstack/*` packages.
 */
export const tanstackConfigPatterns = {
  elementNamePattern: ['@tanstack/**'],
  groupName: 'tanstack',
} satisfies CustomGroupItemConfig;

/**
 * Import-sorting pattern group for `@thaz/*` packages.
 */
export const thazConfigPatterns = {
  elementNamePattern: ['@thaz/**'],
  groupName: 'thaz',
} satisfies CustomGroupItemConfig;

/**
 * Shared Oxfmt configuration for thaz-collective projects: formatting style plus import sort order/grouping.
 */
export const oxfmtConfig: OxfmtConfig = {
  // These values can clash with editorconfig so keep in sync
  endOfLine: 'lf',
  printWidth: 120,
  tabWidth: 2,
  useTabs: false,

  // Everything else after
  arrowParens: 'always',
  bracketSameLine: false,
  bracketSpacing: true,
  jsxSingleQuote: false,
  quoteProps: 'as-needed',
  singleAttributePerLine: true,
  singleQuote: true,
  semi: true,
  trailingComma: 'all',

  overrides: [
    {
      files: ['*.json', '*.jsonc', '*.json5'],
      options: {
        trailingComma: 'none',
      },
    },
  ],

  ignorePatterns: [
    'build/**',
    'dist/**',
    '.output/**',
    '.tanstack/**',
    '.tanstack-start/**',

    'pnpm-lock.yaml',

    '**/.content-collections/**',

    '**/project.inlang/**',

    '**/route-tree.gen.ts',
  ],

  sortPackageJson: true,

  sortImports: {
    order: 'asc',
    newlinesBetween: false,
    internalPattern: ['@src/', '@test/', '@mock/', '#src/', '#test/', '#mock/'],

    customGroups: [
      oxFmtConfigPatterns,
      {
        ...oxFmtConfigPatterns,
        selector: 'type',
        groupName: `type-${oxFmtConfigPatterns.groupName}`,
      },
      oxLintConfigPatterns,
      {
        ...oxLintConfigPatterns,
        selector: 'type',
        groupName: `type-${oxLintConfigPatterns.groupName}`,
      },
      bundlingConfigPatterns,
      {
        ...bundlingConfigPatterns,
        selector: 'type',
        groupName: `type-${bundlingConfigPatterns.groupName}`,
      },
      vitePlusConfigPatterns,
      {
        ...vitePlusConfigPatterns,
        selector: 'type',
        groupName: `type-${vitePlusConfigPatterns.groupName}`,
      },
      viteConfigPatterns,
      {
        ...viteConfigPatterns,
        selector: 'type',
        groupName: `type-${viteConfigPatterns.groupName}`,
      },
      vitestConfigPatterns,
      {
        ...vitestConfigPatterns,
        selector: 'type',
        groupName: `type-${vitestConfigPatterns.groupName}`,
      },
      reactConfigPatterns,
      {
        ...reactConfigPatterns,
        selector: 'type',
        groupName: `type-${reactConfigPatterns.groupName}`,
      },
      tanstackConfigPatterns,
      {
        ...tanstackConfigPatterns,
        selector: 'type',
        groupName: `type-${tanstackConfigPatterns.groupName}`,
      },
      thazConfigPatterns,
      {
        ...thazConfigPatterns,
        selector: 'type',
        groupName: `type-${thazConfigPatterns.groupName}`,
      },
    ],

    groups: [
      ['type-builtin'],
      ['builtin'],

      { newlinesBetween: true },

      [`type-${oxFmtConfigPatterns.groupName}`],
      [oxFmtConfigPatterns.groupName],
      [`type-${oxLintConfigPatterns.groupName}`],
      [oxLintConfigPatterns.groupName],

      { newlinesBetween: true },

      [`type-${vitePlusConfigPatterns.groupName}`],
      [vitePlusConfigPatterns.groupName],
      [`type-${bundlingConfigPatterns.groupName}`],
      [bundlingConfigPatterns.groupName],
      [`type-${viteConfigPatterns.groupName}`],
      [viteConfigPatterns.groupName],
      [`type-${vitestConfigPatterns.groupName}`],
      [vitestConfigPatterns.groupName],

      { newlinesBetween: true },

      [`type-${reactConfigPatterns.groupName}`],
      [reactConfigPatterns.groupName],

      { newlinesBetween: true },

      [`type-${tanstackConfigPatterns.groupName}`],
      [tanstackConfigPatterns.groupName],

      { newlinesBetween: true },

      [`type-${thazConfigPatterns.groupName}`],
      [thazConfigPatterns.groupName],

      { newlinesBetween: true },

      ['type-external'],
      ['external'],

      { newlinesBetween: true },

      ['type-internal', 'type-subpath'],
      ['internal', 'subpath'],

      { newlinesBetween: true },

      ['type-parent', 'type-sibling', 'type-index'],
      ['parent', 'sibling', 'index'],

      { newlinesBetween: true },

      ['style'],

      { newlinesBetween: true },

      ['unknown'],
    ],
  },
};
