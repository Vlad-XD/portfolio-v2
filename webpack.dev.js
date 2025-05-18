const { merge } = require('webpack-merge');
const config = require('./webpack.config.js');
const CopyPlugin = require("copy-webpack-plugin");
const fileWatchList = ["./index.html", "./about.html", "./portfolio.html", "./extras.html"];

module.exports = merge(config, {
  mode: 'development',
  devServer: {
    watchFiles: fileWatchList,
  },
    plugins: [
      new CopyPlugin({
        patterns: [
          // used when hosting web server to allow portfolio images to show up correctly
          {from: "./src/assets/img/screenshots", to: "./assets/img"}
        ]
      }),
    ],
});