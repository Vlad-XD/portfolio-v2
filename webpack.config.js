// webpack.config.js
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: { 
    index: "./src/scripts/index.js",
    about: "./src/scripts/about.js",
    portfolio: "./src/scripts/portfolio.js",
    extras: "./src/scripts/extras.js",
    navbar: "./src/scripts/navbar.js",
    login: "./src/scripts/login.js",
  },
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  devtool: "eval-source-map",
  plugins: [
    new HtmlWebpackPlugin({
      filename: "index.html",
      template: "./src/index.html",
      chunks: ["index"],
    }),    
    new HtmlWebpackPlugin({
      filename: "about.html",
      template: "./src/about.html",
      chunks: ["about", "navbar"],
    }),
    new HtmlWebpackPlugin({
      filename: "portfolio.html",
      template: "./src/portfolio.html",
      chunks: ["portfolio", "navbar"],
    }),
    new HtmlWebpackPlugin({
      filename: "extras.html",
      template: "./src/extras.html",
      chunks: ["extras", "navbar"],
    }),
    new HtmlWebpackPlugin({
      filename: "login.html",
      template: "./src/login.html",
      chunks: ["login"],
    }),
    new MiniCssExtractPlugin(),
    new CopyPlugin({
      patterns: [
        {from: "./src/assets/favicon", to: "./assets/favicon"},
      ]
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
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