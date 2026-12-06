import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import globals from 'globals';
import { plugins, rules } from 'eslint-config-airbnb-extended';
import prettier from 'eslint-config-prettier/flat';

const { base } = rules;

// Reglas de Airbnb (base) sin las de formato: de eso se encarga Prettier
const airbnbBase = [
  base.bestPractices,
  base.errors,
  base.es6,
  base.imports,
  base.strict,
  base.style,
  base.variables,
].map((ruleSet) => ({ name: ruleSet.name, rules: ruleSet.rules }));

export default defineConfig([
  globalIgnores([
    'dist/**',
    'node_modules/**',
    '.devcontainer/**',
    '.vscode/**',
    '.github/**',
    '*.config.js',
  ]),
  {
    files: ['**/*.{js,mjs}'],
    plugins: { js, ...plugins.importX.plugins },
    extends: ['js/recommended'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    settings: {
      'import-x/resolver-next': [plugins.importX.plugins['import-x'].createNodeResolver()],
    },
  },
  ...airbnbBase,
  // Back-end, configuración de Vite
  {
    files: ['server/**/*.{js,mjs}'],
    languageOptions: { globals: { ...globals.node } },
  },
  // Front-end
  {
    files: ['src/**/*.{js,mjs}', 'public/**/*.{js,mjs}'],
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    rules: {
      'no-underscore-dangle': ['error', { allow: ['__filename', '__dirname'] }],
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      // Los alias "#server/*" y devDependencies de configuración
      // ESM en Node exige la extensión .js en imports relativos
      'import-x/extensions': ['error', 'ignorePackages'],
      'import-x/no-unresolved': ['error', { ignore: ['^#'] }],
      'import-x/no-extraneous-dependencies': [
        'error',
        { devDependencies: [] },
      ],
    },
  },
  {
    files: ['src/**/*.{js,mjs}'],
    rules: {
      'no-console': ['warn', {allow: ['warn','error',
      'info']}]
    },
  },
  {
    files: ['server/routes/index.js'],
    rules: {
      'import-x/prefer-default-export': 'off',
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ForInStatement',
          message:
            'for..in loops iterate over the entire prototype chain, which is virtually never what you want. Use Object.{keys,values,entries}, and iterate over the resulting array.',
        },
        {
          selector: 'LabeledStatement',
          message:
            'Labels are a form of GOTO; using them makes code confusing and hard to maintain and understand.',
        },
        {
          selector: 'WithStatement',
          message:
            '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.',
        },
      ],
      'no-continue': 'off',
    },
  },
  // Siempre al final: desactiva reglas que chocan con Prettier
  prettier,
]);
 