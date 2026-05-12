import { Controller } from '../../controllers/protocols/Controller'
import { EvolutionWebhookController } from '../../controllers/webhooks/evolution'
import { ProcessWebhookService } from '../../services/webhooks/process/service'

export const makeEvolutionWebhookController = (): Controller => {
    const processWebhookService = new ProcessWebhookService()
    return new EvolutionWebhookController(processWebhookService)
}