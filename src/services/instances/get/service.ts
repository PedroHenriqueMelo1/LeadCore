import { IInstanceRepository } from '../../../domain/ports/InstanceRepository'
import { IEvolutionClient } from '../../../domain/ports/EvolutionClient'
import { InstanceNotFound } from '../../errors/InstanceNotFound'
import { InstanceNotOwned } from '../../errors/InstanceNotOwned'

export class GetInstanceService {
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

        let evolutionStatus = null
        try {
            evolutionStatus = await this.evolutionClient.getInstance(instance.instanceName)
        } catch {
            // Evolution may be unreachable, still return local data
        }

        return {
            ...instance,
            evolutionStatus
        }
    }
}