// prettier.config.cjs
// @ts-check
/** @type {import("prettier").Config} */
module.exports = {
  // Standard Prettier options
  singleQuote: true,
  trailingComma: 'all',

  // Prettier 3: plugins must be listed explicitly
  plugins: ['@ianvs/prettier-plugin-sort-imports'],

  // Plugin options
  // Order:
  //  1. react
  //  2. other third-party deps
  //  3. blank line
  //  4. relative imports (./ and ../)
  importOrder: ['^react$', '<THIRD_PARTY_MODULES>', '', '^[./]'],

  // Let the plugin fully understand TS/JSX files
  importOrderParserPlugins: ['jsx'],
};
