import { Router } from 'express'
import { adaptRoute } from '../adapters/express-route-adapter'
import { makeEvolutionWebhookController } from '../factories/makeEvolutionWebhookController'

export default (router: Router): void => {
    router.post('/webhooks/evolution', adaptRoute(makeEvolutionWebhookController()))
}