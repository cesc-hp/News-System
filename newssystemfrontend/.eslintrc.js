module.exports = {
  extends: [
    '@nuxtjs',
    'plugin:prettier/recommended',
    'prettier',
    'plugin:nuxt/recommended'
  ],
  env: {
    es6: true,
    browser: true,
    node: true,
    jquery: false,
    jest: false,
    'jest/globals': false
  },
  parserOptions: {
    parser: 'babel-eslint'
  },
  plugins: ['prettier']
}
