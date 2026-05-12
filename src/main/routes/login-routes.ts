import { Router } from "express";
import { adaptRoute } from "../adapters/express-route-adapter";
import { makeLoginController } from "../factories/makeLoginController";

export default (router: Router): void => {
  /*
    #swagger.tags = ['Auth']
    #swagger.description = 'Autentica um usuário e retorna um token JWT'
    #swagger.requestBody = {
      required: true,
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/LoginRequest" }
        }
      }
    }
    #swagger.responses[200] = {
      description: 'Login bem-sucedido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/LoginResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'Parâmetro obrigatório ausente (email ou password)',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/MissingParamError" }
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Senha incorreta',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Usuário não encontrado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.post('/login', adaptRoute(makeLoginController()))
}