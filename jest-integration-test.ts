// jest-integration-test.ts
import type { Config } from 'jest';

const config: Config = {
  collectCoverageFrom: ['<rootDir>/src/**/*/*.ts'],
  collectCoverage: false,
  testEnvironment: 'node',
  coverageProvider: 'v8',
  transform: {
    '.+\\.ts': 'ts-jest',
  },
  testMatch: ['**/*.integration.spec.ts'],
};

export default config;