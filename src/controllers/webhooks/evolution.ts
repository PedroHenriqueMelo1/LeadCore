import { Controller } from '../protocols/Controller'
import { ProcessWebhookService } from '../../services/webhooks/process/service'

export class EvolutionWebhookController implements Controller {
    constructor(
        private readonly processWebhookService: ProcessWebhookService
    ) {}

    async handle(request: any) {
        if (!request.body) {
            return { statusCode: 400, body: { error: 'Payload não fornecido' } }
        }

        const result = await this.processWebhookService.execute(request.body)

        return { statusCode: 200, body: result }
    }
}