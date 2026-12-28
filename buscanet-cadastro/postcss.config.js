export default {
    plugins: {
        '@stylexjs/postcss-plugin': {
            include: ['resources/js/**/*.{js,jsx,ts,tsx}'],
            useCSSLayers: false,
        },
        autoprefixer: {},
    },
};
