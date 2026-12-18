
module.exports = {
    testEnvironment: 'jsdom',

    transform: {
        '^.+\\.[jt]sx?$': 'babel-jest',
    },

    testMatch: [
        '**/*.test.js',
        '**/*.test.jsx',
    ],

    setupFilesAfterEnv: [
        '<rootDir>/src/setupTests.js',
    ],

    clearMocks: true,

    collectCoverageFrom: [
        'src/**/*.{js,jsx}',
        '!src/**/*.test.{js,jsx}',
        '!src/setupTests.js',
        '!src/main.jsx',
        '!src/mocks/**',
    ],

    coverageReporters: [
        'text',
        'html',
    ],
}
