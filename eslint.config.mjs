const readonly = (names) => Object.fromEntries(names.map((name) => [name, 'readonly']));

export default [
  {
    files: ['app.js', '*.mjs'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    rules: {
      eqeqeq: 'error',
      'no-constant-condition': 'error',
      'no-dupe-keys': 'error',
      'no-redeclare': 'error',
      'no-undef': 'error',
      'no-unreachable': 'error',
      'no-unused-vars': 'error',
    },
  },
  { files: ['app.js'], languageOptions: { globals: readonly(['confirm', 'document', 'fetch']) } },
  {
    files: ['*.mjs'],
    languageOptions: {
      globals: readonly(['Buffer', 'URL', 'clearTimeout', 'console', 'fetch', 'process', 'setTimeout']),
    },
  },
];
