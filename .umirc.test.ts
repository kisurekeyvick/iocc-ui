import { defineConfig } from "umi";

export default defineConfig({
    title: '协同test环境',
    favicons: ['/favicon.ico'],
    define: {
        'process.env': process.env
    },
})