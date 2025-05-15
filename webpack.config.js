// webpack.config.js
const path = require("path");
const WebpackShellPluginNext = require('webpack-shell-plugin-next');
const HtmlWebpackPlugin = require("html-webpack-plugin");
const fileWatchList = ["./index.html", "./about.html", "./portfolio.html", "./extras.html"];

module.exports = {
  mode: "development",
  entry: { 
    index: "./scripts/index.js",
    about: "./scripts/about.js",
    portfolio: "./scripts/portfolio.js",
    extras: "./scripts/extras.js",
    navbar: "./scripts/navbar.js",
  },
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  devtool: "eval-source-map",
  devServer: {
    watchFiles: fileWatchList,
  },
  plugins: [
    new WebpackShellPluginNext({
      onBuildEnd:{
        scripts: ['node ./scripts/portfolioScreenshot.js'],
        blocking: true,
        parallel: false
      }, 
    }),
    new HtmlWebpackPlugin({
      filename: "index.html",
      template: "./index.html",
      chunks: ["index"],
    }),    
    new HtmlWebpackPlugin({
      filename: "about.html",
      template: "./about.html",
      chunks: ["about", "navbar"],
    }),
    new HtmlWebpackPlugin({
      filename: "portfolio.html",
      template: "./portfolio.html",
      chunks: ["portfolio", "navbar"],
    }),
    new HtmlWebpackPlugin({
      filename: "extras.html",
      template: "./extras.html",
      chunks: ["extras", "navbar"],
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.html$/i,
        loader: "html-loader",
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
      },  
    ],
  },
};