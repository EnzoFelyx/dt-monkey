/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['react-native-gesture-handler/jestSetup', '<rootDir>/jest.setup.js'],
  // Mesmo alias do tsconfig: o Metro resolve o @/ pelo Babel, os mocks do Jest não.
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.css$': '<rootDir>/jest.styleMock.js',
  },
  // Resolver oficial: sem ele, o Reanimated e o Worklets procuram os módulos nativos.
  resolver: 'react-native-reanimated/jest/resolver',
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts', '!src/shared/testing/**'],
};
