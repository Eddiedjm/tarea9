/* eslint-disable prefer-arrow/prefer-arrow-functions */
module.exports = {
  staticPageGenerationTimeout: 180,
  // Descomentar solo si realmente usas la librería 'styled-components' además de Ant Design
  // compiler: {
  //   styledComponents: true,
  // },
  transpilePackages: [
    'antd',
    '@ant-design/icons',
    '@ant-design/cssinjs',
    'rc-util',
    'rc-table',
    'rc-tree',
    'rc-pagination',
    'rc-picker',
  ],
  async rewrites() {
    return [];
  },
};
