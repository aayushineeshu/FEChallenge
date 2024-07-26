const path = require("path");
const HtmlWebpackPlugin = require('html-webpack-plugin');


module.exports = {
  mode: "development",
  entry: {
    main: "./src/main.ts",
  },
  stats: {
    children: true,
  },
  output: {
    filename: "[name].js",
    path: path.resolve(__dirname, "dist"),
    publicPath: '/dist/', // Ensure assets are served from the /dist/ directory
  },
  resolve: {
    extensions: [".ts", ".js", "json"],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource', // Handles static assets like images
      },
      {
        test: /\.js$/,
        use: "babel-loader",
        exclude: /node_modules/,
      },
    ],
  },
  target: ["web", "browserslist:> 0.5%, last 2 versions, Firefox ESR"],
  devtool: 'source-map',
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html', // Path to HTML file
      filename: 'index.html',
    }),
  ],
};
