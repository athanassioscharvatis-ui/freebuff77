import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';
import babelParser from '@babel/eslint-parser';
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
  {
    files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
    languageOptions: {
      parser: babelParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          babelrc: false,
          configFile: false,
          parserOpts: {
            plugins: [['typescript', { dts: false }], 'jsx'],
          },
        },
      },
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      // Rules of Hooks are a hard rule here. The newer React Compiler rules
      // (set-state-in-effect, refs, ...) are not enabled yet: the current code
      // sets state inside effects on purpose, and changing that needs its own
      // review. Turn them on one by one later.
      'react-hooks/rules-of-hooks': 'error',
    },
  },
];
