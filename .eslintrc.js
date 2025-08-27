module.exports = {
  env: {
    browser: false,
    node: true,
    es2021: true,
    'react-native/react-native': true,
    jest: true
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-native/all',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended'
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: { jsx: true },
    ecmaVersion: 2021,
    sourceType: 'module'
  },
  plugins: ['react', 'react-native', '@typescript-eslint', 'prettier', 'jest'],
  rules: {
    'react-native/no-inline-styles': 'off',
    'react/react-in-jsx-scope': 'off',
    'no-console': 'warn'
  },
  settings: {
    react: { version: 'detect' }
  }
};
