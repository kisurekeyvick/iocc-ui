import { defineConfig } from "umi";
const CompressionPlugin = require('compression-webpack-plugin');

export default defineConfig({
  routes: [
    // { path: "/", component: "@/pages/login" },
    { path: "/quickLogin", component: "@/pages/login/QuickLogin" },
    { path: "/monitoring", component: "@/pages/monitoring" },
    { path: "/*", component: "@/pages/error" },
  ],
  npmClient: 'pnpm',
  devtool: 'source-map',
  favicons: ['./stFavicon.ico'],
  title: '智慧地铁综合指挥中心',
  outputPath: 'dist/iocc-ui',
  hash: true, 
  base: process.env.NODE_ENV === 'production' ? '/iocc-ui/' : '/',
  publicPath: process.env.NODE_ENV === 'production' ? '/iocc-ui/' : '/',
  chainWebpack: (config) => {
    if (process.env.NODE_ENV === 'production') {
      config.plugin('compression-webpack-plugin').use(CompressionPlugin, [
        {
          test: /\.(svg)$/,
          threshold: 10240,
          deleteOriginalAssets: false,
        },
      ]);
    } 
  },  
  define: {
    'process.env': {
      NODE_ENV: 'development',
      UMI_ENV: 'development',
      PUBLIC_PATH: '/',
      // PROXY_URL: 'http://52.83.93.153:4188/prod-api', //'https://sc2.microspicy.com:8077/prod-api', //'http://dev.unint32.com/prod-api'
      PROXY_URL: 'http://52.83.93.153:4188/prod-api'//'http://172.19.200.24:4188/prod-api',
    },
  },
  proxy: {
    '/prod-api': {
      // target: 'http://52.83.93.153:4188/prod-api', 
      target: 'http://52.83.93.153:4188/prod-api', //'http://172.19.200.24:4188/prod-api',
      changeOrigin: true,
      pathRewrite: { '^/prod-api': '' },
    },
  }
});
