module.exports = {
    env: {
        browser: true,
        es2021: true,
        node: true,
    },
    extends: 'airbnb-base',
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
    },
    rules: {
        'import/no-unresolved': ['error', { ignore: ['vitest/config'] }],
        'import/extensions': ['error', 'ignorePackages', { js: 'always' }],
        'no-underscore-dangle': ['error', { allow: ['__dirname', '__filename'] }],
    },
    overrides: [
        {
            files: ['bin/**/*.js'],
            rules: { 'no-console': 'off' },
        },
    ],
}
