import { logger } from '../../../infra/logger'
import { ILeadRepository } from '../../../domain/ports/LeadRepository'

export class ProcessWebhookService {
    constructor(
        private readonly leadRepository: ILeadRepository
    ) {}

    async execute(body: any) {
        logger.error({ event: 'evolution_webhook', payload: body })

        const eventType = body.event

        // Só processamos o evento message.upsert
        if (eventType !== 'messages.upsert') {
            return {
                received: true,
                eventType,
                action: 'ignored',
                reason: `Evento "${eventType}" não requer processamento`
            }
        }





        const remoteJid = body.data?.key?.remoteJid
        const instanceName = body.instance

        console.log(`SERVICE EXECUTANDO, EVENTO: message.upsert da instância ${instanceName} JID: ${remoteJid}`)

        if (!remoteJid) {
            logger.warn({ msg: 'Webhook message.upsert sem remoteJid', payload: body })
            return {
                received: true,
                eventType,
                action: 'ignored',
                reason: 'remoteJid não encontrado no payload'
            }
        }

        if (!instanceName) {
            logger.warn({ msg: 'Webhook message.upsert sem instance name', payload: body })
            return {
                received: true,
                eventType,
                action: 'ignored',
                reason: 'instanceName não encontrado no payload'
            }
        }

        const leadExistente = await this.leadRepository.findByRemoteJid(remoteJid)

        if (!leadExistente) {
            // Lead nunca visto → estado "iniciar"
            const novoLead = await this.leadRepository.create(
                remoteJid,
                instanceName,
                'em_atendimento'
            )

            return {
                received: true,
                eventType,
                action: 'iniciar',
                reason: 'Lead inexistente, criado e movido para em_atendimento',
                lead: novoLead
            }
        }

        // Lead já existe → retorna o status atual
        return {
            received: true,
            eventType,
            action: leadExistente.status,
            reason: `Lead já existe com status "${leadExistente.status}"`,
            lead: leadExistente
        }
    }
}