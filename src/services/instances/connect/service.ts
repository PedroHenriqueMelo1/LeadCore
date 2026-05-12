import { IInstanceRepository } from '../../../domain/ports/InstanceRepository'
import { IEvolutionClient } from '../../../domain/ports/EvolutionClient'
import { InstanceNotFound } from '../../errors/InstanceNotFound'
import { InstanceNotOwned } from '../../errors/InstanceNotOwned'

export class ConnectInstanceService {
    constructor(
        private readonly instanceRepository: IInstanceRepository,
        private readonly evolutionClient: IEvolutionClient
    ) {}

    async execute(userId: string, instanceId: string) {
        const instance = await this.instanceRepository.findById(instanceId)

        if (!instance) {
            return new InstanceNotFound(instanceId)
        }

        if (instance.userId !== userId) {
            return new InstanceNotOwned()
        }

        try {
            const result = await this.evolutionClient.connectInstance(instance.instanceName)

            return {
                instanceId,
                instanceName: instance.instanceName,
                qrCode: result.qrCode
            }
        } catch (error) {
            return error instanceof Error ? error : new Error(String(error))
        }
    }
}