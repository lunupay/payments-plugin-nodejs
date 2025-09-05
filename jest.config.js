
module.exports = {
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
  testPathIgnorePatterns: [
    '/dist/',
    '/build/',
    '/config/',
    '/build-scripts/',
    '/public/',
    '/coverage',
    '/node_modules/',
  ],
  // testEnvironment: 'jest-environment-jsdom-fourteen',
  testRegex: '.*\\.(spec|test)\\.[jt]sx?$',
  setupFiles: [],
  moduleFileExtensions: [
    'web.js',
    'js',
    'web.ts',
    'ts',
    'web.tsx',
    'tsx',
    'json',
    'web.jsx',
    'jsx',
    'node',
  ],
};
