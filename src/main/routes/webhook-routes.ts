import { Router } from 'express'
import { adaptRoute } from '../adapters/express-route-adapter'
import { makeEvolutionWebhookController } from '../factories/makeEvolutionWebhookController'

export default (router: Router): void => {
  /*
    #swagger.tags = ['Webhooks']
    #swagger.description = 'Recebe eventos de webhook da Evolution API (mensagens, status, etc)'
    #swagger.requestBody = {
      required: true,
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/WebhookPayload" }
        }
      }
    }
    #swagger.responses[200] = {
      description: 'Webhook processado com sucesso',
      content: {
        "application/json": {
          schema: { status: 'processed' }
        }
      }
    }
    #swagger.responses[400] = {
      description: 'Payload não fornecido',
      content: {
        "application/json": {
          schema: { $ref: "#/components/schemas/ErrorResponse" }
        }
      }
    }
  */
  router.post('/webhooks/evolution', adaptRoute(makeEvolutionWebhookController()))
}