import order from 'stylelint-config-recess-order'

export default {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-prettier-scss', order],
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],
  plugins: ['stylelint-order'],
  rules: {
    'selector-class-pattern': null,
    'no-empty-source': null,
    'custom-property-pattern': null,
    // 允许浏览器厂商前缀（项目里有意保留，--fix 会自动剥离会破坏 iOS/FF 兼容性）
    'property-no-vendor-prefix': null,
    // 允许字体名 / SVG currentColor / optimizeLegibility 等大小写
    'value-keyword-case': null,
    // SCSS 常用放宽
    'scss/dollar-variable-pattern': null,
    'scss/at-rule-no-unknown': [true, { ignoreAtRules: ['tailwind', 'apply', 'layer'] }],
  },
}
