import path from 'node:path';
import { fileURLToPath } from 'node:url';
import styleXPlugin from '@stylexjs/babel-plugin';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const stylexOptions = {
    dev: false,
    test: false,
    runtimeInjection: false,
    treeshakeCompensation: true,
    unstable_moduleResolution: {
        type: 'commonJS',
        rootDir: __dirname,
    },
};

export default {
    presets: [
        '@babel/preset-typescript',
        ['@babel/preset-react', { runtime: 'automatic' }],
    ],
    plugins: [
        [styleXPlugin, stylexOptions],
    ],
};
