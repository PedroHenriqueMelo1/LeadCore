import { IInstanceRepository } from '../../../domain/ports/InstanceRepository'
import { IEvolutionClient } from '../../../domain/ports/EvolutionClient'
import { InstanceNotFound } from '../../errors/InstanceNotFound'
import { InstanceNotOwned } from '../../errors/InstanceNotOwned'

export class RestartInstanceService {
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
            await this.evolutionClient.restartInstance(instance.instanceName)
        } catch (error) {
            return error instanceof Error ? error : new Error(String(error))
        }

        await this.instanceRepository.updateStatus(instanceId, 'restarting')

        return { restarted: true, instanceId, instanceName: instance.instanceName }
    }
}