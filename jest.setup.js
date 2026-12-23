// Só o que depende de código nativo é simulado aqui. A rede é simulada em src/shared/testing/fakeApi.ts.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...require('@gorhom/bottom-sheet/mock') }));
jest.mock('react-native-worklets', () => require('react-native-worklets/lib/module/mock'));
