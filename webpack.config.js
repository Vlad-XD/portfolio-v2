// webpack.config.js
const path = require("path");
const WebpackShellPluginNext = require('webpack-shell-plugin-next');

module.exports = {
  mode: "development",
  entry: "./scripts/portfolio.js",
  output: {
    filename: "portfolio.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  plugins: [
    new WebpackShellPluginNext({
      onBeforeBuild:{
        scripts: ['node ./scripts/portfolioScreenshot.js'],
        blocking: true,
        parallel: false
      }, 
    })
  ],
};