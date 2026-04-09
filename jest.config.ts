/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

import type {Config} from 'jest';

const config: Config = {

collectCoverageFrom: ['<rootDir>/src/**/*/*.ts'],
collectCoverage: true,
coverageDirectory: "coverage",
testEnvironment: 'node',
coverageProvider: "v8",
transform: {
    '.+\\.ts': 'ts-jest'
  }, // Flag mais importante do arquivo de configuração sem isso vai dar problema nos módulos.
  

}

export default config;
