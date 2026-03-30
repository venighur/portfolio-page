const { merge } = require('webpack-merge');
const common = require('./common.config');
const path = require('path');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-source-map',
  target: 'web',
  devServer: {
    static: {
      directory: path.join(__dirname, '../public'),
      watch: true,
    },
    hot: true,
    compress: true,
    port: 3000,
    historyApiFallback: true,
  },
});