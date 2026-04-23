import config from "./jest.config";
config.testMatch = ['**/*.spec.ts']
module.exports = config


// definindo regra de teste, só rode testes que tenham spec.ts no final ou seja testes de integrçaões.