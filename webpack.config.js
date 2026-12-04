const path = require(`path`);
const MomentLocalesPlugin = require(`moment-locales-webpack-plugin`);

module.exports = {
  mode: `development`,
  entry: `./src/main.js`,
  output: {
    path: path.join(__dirname, `public`),
    filename: `bundle.js`
  },
  devtool: `source-map`,
  devServer: {
    static: {
      directory: path.join(__dirname, `public`)
    },
    compress: true,
    port: 3000
  },
  plugins: [
    new MomentLocalesPlugin({
      localesToKeep: [`es-us`, `ru`],
    })
  ]
};
