import { logger } from '../../../infra/logger'

export class ProcessWebhookService {
    async execute(event: any) {
        logger.error(JSON.stringify({ event: 'evolution_webhook', payload: event }))

        // Fase 1: apenas registrar o evento
        return {
            received: true,
            eventType: event.event || 'unknown',
            timestamp: new Date().toISOString()
        }
    }
}