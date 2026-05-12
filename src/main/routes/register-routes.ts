import { Router } from "express";
import { adaptRoute } from "../adapters/express-route-adapter";
import { makeRegisterController } from "../factories/makeRegisterController";

export default (router: Router): void => {
  /*
    #swagger.tags = ['Auth']
    #swagger.description = 'Registra um novo usuário no sistema'
    #swagger.requestBody = {
      required: true,
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/RegisterRequest" }
        }
      }
    }
    #swagger.responses[200] = {
      description: 'Usuário criado com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/RegisterResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'Parâmetro obrigatório ausente ou erro de validação (name, cpf, email, password, passwordConfirmation)',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/MissingParamError" }
        }
      }
    }
  */
  router.post('/register', adaptRoute(makeRegisterController()))
}