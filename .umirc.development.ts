import { defineConfig } from "umi";

export default defineConfig({
    title: '协同dev环境',
    favicons: ['./favicon.ico'],
    define: {
        'process.env': process.env
    },
})