import { IInstanceRepository } from '../../../domain/ports/InstanceRepository'
import { IEvolutionClient } from '../../../domain/ports/EvolutionClient'
import { InstanceLimitReached } from '../../errors/InstanceLimitReached'

const DEFAULT_LIMIT = parseInt(process.env.INSTANCE_LIMIT_PER_USER || '3', 10)

export class CreateInstanceService {
    constructor(
        private readonly instanceRepository: IInstanceRepository,
        private readonly evolutionClient: IEvolutionClient,
        private readonly limit: number = DEFAULT_LIMIT
    ) {}

    async execute(userId: string, instanceName: string) {
        const exists = await this.instanceRepository.findByNameAndUser(userId, instanceName)
        if (exists) {
            return new InstanceLimitReached(this.limit) // reuse error for duplicate name
        }

        const count = await this.instanceRepository.countByUser(userId)
        if (count >= this.limit) {
            return new InstanceLimitReached(this.limit)
        }

        let evolutionResult
        try {
            evolutionResult = await this.evolutionClient.createInstance(instanceName)
        } catch (err: any) {
            return err
        }

        const instance = await this.instanceRepository.create(userId, instanceName, evolutionResult)

        return {
            id: instance.id,
            instanceName: instance.instanceName,
            status: instance.status,
            evolutionData: evolutionResult
        }
    }
}