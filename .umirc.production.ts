import { defineConfig } from "umi";

export default defineConfig({
    title: '运营协同中心',
    favicons: ['./stFavicon.ico'],
    define: {
        'process.env': process.env
    },
})