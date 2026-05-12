import { IInstanceRepository } from '../../../domain/ports/InstanceRepository'
import { IEvolutionClient } from '../../../domain/ports/EvolutionClient'
import { InstanceNotFound } from '../../errors/InstanceNotFound'
import { InstanceNotOwned } from '../../errors/InstanceNotOwned'

export class SendMediaService {
    constructor(
        private readonly instanceRepository: IInstanceRepository,
        private readonly evolutionClient: IEvolutionClient
    ) {}

    async execute(userId: string, instanceId: string, to: string, media: { url: string; caption?: string; mimeType?: string }) {
        const instance = await this.instanceRepository.findById(instanceId)

        if (!instance) {
            return new InstanceNotFound(instanceId)
        }

        if (instance.userId !== userId) {
            return new InstanceNotOwned()
        }

        try {
            const result = await this.evolutionClient.sendMedia(instance.instanceName, to, media)

            return {
                instanceId,
                instanceName: instance.instanceName,
                to,
                messageId: result.messageId
            }
        } catch (error) {
            return error instanceof Error ? error : new Error(String(error))
        }
    }
}