import { defineConfig } from "umi";
const CompressionPlugin = require('compression-webpack-plugin');

export default defineConfig({
  routes: [
    { path: "/", component: "@/pages/login" },
    { path: "/quickLogin", component: "@/pages/login/QuickLogin" },
    { path: "/monitoring", component: "@/pages/monitoring" },
    { path: "/*", component: "@/pages/error" },
  ],
  npmClient: 'pnpm',
  devtool: 'source-map',
  favicons: ['./stFavicon.ico'],
  title: '智慧地铁综合指挥中心',
  outputPath: 'dist/iocc-ui',
  // history: {
  //   type: 'hash'
  // },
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
  // extraPostCSSPlugins: [
  //   require('postcss-px-to-viewport')({
  //     unitToConvert: 'px',
  //     viewportWidth: 7680, //视口的宽度，对应的时设计稿的宽度/2，一般为750，对应iPhone6的宽度
  //     unitPrecision: 5,   //指定‘px’转换为视口单位值的小数位数（很多时候无法整除）小数位为5位
  //     propList: ['*'],
  //     viewportUnit: 'vw',
  //     fontViewportUnit: 'vw',
  //     selectorBlackList: [],  // 需要忽略的CSS选择器，不会转为视口单位，使用原有的px等单位
  //     minPixelValue: 1,
  //     mediaQuery: false, //允许在媒体查询中转换为‘px’,使用媒体查询，再对一些东西进行配置
  //     replace: true,
  //     exclude: [],  // [/TabBar/]  //不需要转化的组件文件名正则，必须是正则表达式
  //     landscape: false,
  //     landscapeUnit: 'vw',
  //     landscapeWidth: 568,
  //   }),
  // ],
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
