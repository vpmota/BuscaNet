import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import { transformAsync } from '@babel/core';
import babelConfig from './babel.config.js';

function stylexTransformPlugin() {
    return {
        name: 'buscanet-stylex-babel',
        enforce: 'pre',
        async transform(code, id) {
            const cleanId = id.split('?')[0];
            if (!/\.(tsx|ts|jsx|js)$/.test(cleanId)) return null;
            if (cleanId.includes('node_modules')) return null;
            if (!code.includes('@stylexjs/stylex')) return null;

            const result = await transformAsync(code, {
                filename: cleanId,
                babelrc: false,
                configFile: false,
                presets: babelConfig.presets,
                plugins: babelConfig.plugins,
                sourceMaps: true,
            });

            if (!result || !result.code) return null;
            return {
                code: result.code,
                map: result.map,
            };
        },
    };
}

export default defineConfig({
    plugins: [
        stylexTransformPlugin(),
        laravel({
            input: ['resources/css/app.css', 'resources/js/main.tsx'],
            refresh: true,
        }),
        react(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
