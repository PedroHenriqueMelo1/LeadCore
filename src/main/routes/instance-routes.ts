import { Router } from 'express'
import { adaptRoute } from '../adapters/express-route-adapter'
import { authRequired } from '../middlewares/auth-required'
import { rateLimiter } from '../middlewares/rate-limiter'
import { makeCreateInstanceController } from '../factories/makeCreateInstanceController'
import { makeListInstancesController } from '../factories/makeListInstancesController'
import { makeGetInstanceController } from '../factories/makeGetInstanceController'
import { makeDeleteInstanceController } from '../factories/makeDeleteInstanceController'
import { makeConnectInstanceController } from '../factories/makeConnectInstanceController'
import { makeDisconnectInstanceController } from '../factories/makeDisconnectInstanceController'
import { makeRestartInstanceController } from '../factories/makeRestartInstanceController'

export default (router: Router): void => {
  /*
    #swagger.tags = ['Instances']
    #swagger.description = 'Cria uma nova instância WhatsApp'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.requestBody = {
      required: true,
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/CreateInstanceRequest" }
        }
      }
    }
    #swagger.responses[201] = {
      description: 'Instância criada com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/InstanceResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'Parâmetro obrigatório ausente (instanceName) ou limite de instâncias atingido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Usuário não autenticado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[500] = {
      description: 'Erro interno do servidor',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.post('/instances',
    authRequired,
    rateLimiter,
    adaptRoute(makeCreateInstanceController())
  )

  /*
    #swagger.tags = ['Instances']
    #swagger.description = 'Lista todas as instâncias do usuário autenticado'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.responses[200] = {
      description: 'Lista de instâncias',
      content: {
        "application/json": {
          schema: [{ $ref: "#/components/schemas/InstanceResponse" }]
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Usuário não autenticado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.get('/instances',
    authRequired,
    rateLimiter,
    adaptRoute(makeListInstancesController())
  )

  /*
    #swagger.tags = ['Instances']
    #swagger.description = 'Obtém detalhes de uma instância específica'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID da instância',
      required: true,
      type: 'string'
    }
    #swagger.responses[200] = {
      description: 'Detalhes da instância',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/InstanceResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'ID da instância não fornecido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Usuário não autenticado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[403] = {
      description: 'Instância não pertence ao usuário',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Instância não encontrada',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.get('/instances/:id',
    authRequired,
    rateLimiter,
    adaptRoute(makeGetInstanceController())
  )

  /*
    #swagger.tags = ['Instances']
    #swagger.description = 'Remove uma instância WhatsApp'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID da instância',
      required: true,
      type: 'string'
    }
    #swagger.responses[200] = {
      description: 'Instância removida com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/InstanceResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'ID da instância não fornecido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Usuário não autenticado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[403] = {
      description: 'Instância não pertence ao usuário',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Instância não encontrada',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.delete('/instances/:id',
    authRequired,
    rateLimiter,
    adaptRoute(makeDeleteInstanceController())
  )

  /*
    #swagger.tags = ['Instances']
    #swagger.description = 'Gera QR code para conectar uma instância WhatsApp'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID da instância',
      required: true,
      type: 'string'
    }
    #swagger.responses[200] = {
      description: 'QR code gerado com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/InstanceResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'ID da instância não fornecido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Usuário não autenticado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[403] = {
      description: 'Instância não pertence ao usuário',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Instância não encontrada',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[500] = {
      description: 'Erro interno do servidor',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.post('/instances/:id/connect',
    authRequired,
    rateLimiter,
    adaptRoute(makeConnectInstanceController())
  )

  /*
    #swagger.tags = ['Instances']
    #swagger.description = 'Desconecta uma instância WhatsApp'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID da instância',
      required: true,
      type: 'string'
    }
    #swagger.responses[200] = {
      description: 'Instância desconectada com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/InstanceResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'ID da instância não fornecido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Usuário não autenticado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[403] = {
      description: 'Instância não pertence ao usuário',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Instância não encontrada',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.post('/instances/:id/disconnect',
    authRequired,
    rateLimiter,
    adaptRoute(makeDisconnectInstanceController())
  )

  /*
    #swagger.tags = ['Instances']
    #swagger.description = 'Reinicia uma instância WhatsApp'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID da instância',
      required: true,
      type: 'string'
    }
    #swagger.responses[200] = {
      description: 'Instância reiniciada com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/InstanceResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'ID da instância não fornecido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[401] = {
      description: 'Usuário não autenticado',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[403] = {
      description: 'Instância não pertence ao usuário',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
    #swagger.responses[404] = {
      description: 'Instância não encontrada',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.post('/instances/:id/restart',
    authRequired,
    rateLimiter,
    adaptRoute(makeRestartInstanceController())
  )
}