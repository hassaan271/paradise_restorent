const nextJest = require('next/jest');
const createJestConfig = nextJest({ dir: './' });

const customJestConfig = {
    setupFilesAfterFramework: ['<rootDir>/jest.setup.js'],
    testEnvironment: 'jest-environment-jsdom',
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/$1',
        '^leaflet$': '<rootDir>/__mocks__/leaflet.js',
        '^react-leaflet$': '<rootDir>/__mocks__/react-leaflet.js',
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    },
    testPathPattern: ['**/__tests__/**/*.test.[jt]s?(x)'],
    collectCoverageFrom: [
        'components/**/*.{js,jsx,ts,tsx}',
        'pages/**/*.{js,jsx,ts,tsx}',
        '!pages/_app.tsx',
        '!pages/_document.tsx',
    ],
};

module.exports = createJestConfig(customJestConfig);
