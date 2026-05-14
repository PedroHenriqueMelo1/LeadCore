import { Controller } from '../../controllers/protocols/Controller'
import { EvolutionWebhookController } from '../../controllers/webhooks/evolution'
import { ProcessWebhookService } from '../../services/webhooks/process/service'
import { LeadRepository } from '../../repository/leads/repository'

export const makeEvolutionWebhookController = (): Controller => {
    const leadRepository = new LeadRepository()
    const processWebhookService = new ProcessWebhookService(leadRepository)
    return new EvolutionWebhookController(processWebhookService)
}