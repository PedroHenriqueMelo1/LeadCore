import { Router } from 'express'
import { adaptRoute } from '../adapters/express-route-adapter'
import { authRequired } from '../middlewares/auth-required'
import { rateLimiter } from '../middlewares/rate-limiter'
import { makeSendTextController } from '../factories/makeSendTextController'
import { makeSendMediaController } from '../factories/makeSendMediaController'

export default (router: Router): void => {
  /*
    #swagger.tags = ['Messages']
    #swagger.description = 'Envia uma mensagem de texto via WhatsApp'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID da instância',
      required: true,
      type: 'string'
    }
    #swagger.requestBody = {
      required: true,
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/SendTextRequest" }
        }
      }
    }
    #swagger.responses[200] = {
      description: 'Mensagem enviada com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/MessageResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'Parâmetro obrigatório ausente (to, text) ou ID da instância não fornecido',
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
  router.post('/instances/:id/messages/text',
    authRequired,
    rateLimiter,
    adaptRoute(makeSendTextController())
  )

  /*
    #swagger.tags = ['Messages']
    #swagger.description = 'Envia uma mensagem de mídia (imagem, vídeo, etc) via WhatsApp'
    #swagger.security = [{ bearerAuth: [] }]
    #swagger.parameters['id'] = {
      in: 'path',
      description: 'ID da instância',
      required: true,
      type: 'string'
    }
    #swagger.requestBody = {
      required: true,
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/SendMediaRequest" }
        }
      }
    }
    #swagger.responses[200] = {
      description: 'Mídia enviada com sucesso',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/MessageResponse" }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'Parâmetro obrigatório ausente (to, url) ou ID da instância não fornecido',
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
  router.post('/instances/:id/messages/media',
    authRequired,
    rateLimiter,
    adaptRoute(makeSendMediaController())
  )
}